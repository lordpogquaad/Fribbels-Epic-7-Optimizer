# Report-only SpotBugs run over the backend (yarn lint:spotbugs). Never fails on findings; exits non-zero
# only when Maven itself cannot run or the report was not written by this run. Uses the same JDK and Maven
# as build_backend.ps1; the plugin lives in the backend pom.xml with failOnError=false.
# Report: 3. Backend/1. Source/target/spotbugsXml.xml. After the run, one problem line per bug is printed
# for the Problems panel (format and helpers: lint_problems.ps1): the bug type is the code; the level comes
# from SpotBugs' rank (1 to 9 `error`, 10 to 14 `warning`, 15 to 20 `info`), and priority 1 raises an
# `info` to `warning`. The location is the bug's own source line, else its method's, its class's or its
# field's: the first of those whose `sourcepath` exists under a SrcDir of the report (so the path printed is
# the real `com/fribbels/...` file, never a numbered junction folder); with no line it is line 1.
$ErrorActionPreference = "Stop"
$backendRoot = "$PSScriptRoot\..\..\3. Backend"
. "$PSScriptRoot\maven_exe.ps1"
$mvnExe = Get-MavenExe
. "$PSScriptRoot\java_home.ps1"
. "$PSScriptRoot\lint_problems.ps1"

if (!(Test-Path $env:JAVA_HOME)) { Write-Error "JAVA_HOME not found: $env:JAVA_HOME"; exit 1 }
if (!(Test-Path $mvnExe)) { Write-Error "Maven not found at $mvnExe - run build_backend.ps1 once to download it."; exit 1 }

Set-Location "$backendRoot\1. Source"
$startedAt = Get-Date
& $mvnExe compile spotbugs:spotbugs
if ($LASTEXITCODE -ne 0) {
    Write-Error "SpotBugs run failed (exit $LASTEXITCODE) - see output above."
    exit 1
}

$report = "$((Get-Location).Path)\target\spotbugsXml.xml"
Assert-FreshReport $report $startedAt
Write-Host "SpotBugs report: $report"

$xml = [xml](Get-Content -LiteralPath $report -Raw -Encoding UTF8)
$srcDirs = @($xml.BugCollection.Project.SrcDir | ForEach-Object { if ($_ -is [string]) { $_ } else { $_.'#text' } })

# The first SourceLine (bug, then method, class, field) that names a file found under a SrcDir.
# Returns @{ File; Line } or $null. A SourceLine without `start` gives line 1.
function Resolve-BugLocation($bug) {
    $lines = @($bug.SourceLine) + @($bug.Method.SourceLine) + @($bug.Class.SourceLine) + @($bug.Field.SourceLine)
    foreach ($sl in $lines) {
        if (!$sl -or !$sl.sourcepath) { continue }
        foreach ($dir in $srcDirs) {
            $candidate = Join-Path $dir ($sl.sourcepath -replace '/', '\')
            if (Test-Path -LiteralPath $candidate -PathType Leaf) {
                $line = 1
                if ($sl.start) { $line = [int]$sl.start }
                return @{ File = $candidate; Line = $line }
            }
        }
    }
    return $null
}

$count = 0
$unplaced = 0
# A clean report has no <BugInstance>, and @($null) still loops once: the filter drops that empty item.
foreach ($bug in @($xml.BugCollection.BugInstance | Where-Object { $_ })) {
    $rank = [int]$bug.rank
    $level = if ($rank -le 9) { 'error' } elseif ($rank -le 14) { 'warning' } else { 'info' }
    if ($level -eq 'info' -and [int]$bug.priority -eq 1) { $level = 'warning' }
    $message = $bug.LongMessage
    $where = Resolve-BugLocation $bug
    if (!$where) {
        # No source file found for any location: name the class so the finding is not lost.
        $unplaced++
        Write-Host "SpotBugs: no source file for $($bug.type) in $($bug.Class.classname): $message"
        continue
    }
    Write-ProblemLine $where.File $where.Line 1 $level $bug.type $message
    $count++
}
Write-Host "SpotBugs: $count bugs listed, $unplaced without a source file, from $report"
