# Report-only PMD run over the backend (yarn lint:java). Never fails on findings; exits non-zero only
# when Maven itself cannot run or the report was not written by this run. Uses the same JDK and Maven as
# build_backend.ps1; the plugin and the ruleset live in the backend pom.xml and pmd-ruleset.xml.
# Report: 3. Backend/1. Source/target/pmd.xml. After the run, one problem line per violation is printed
# for the Problems panel (format and helpers: lint_problems.ps1): the rule name is the code, PMD priority
# 1 is `error`, 2 is `warning` and 3 to 5 are `info`.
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
& $mvnExe pmd:pmd pmd:check
if ($LASTEXITCODE -ne 0) {
    Write-Error "PMD run failed (exit $LASTEXITCODE) - see output above."
    exit 1
}

$report = "$((Get-Location).Path)\target\pmd.xml"
Assert-FreshReport $report $startedAt
$levels = @{ 1 = 'error'; 2 = 'warning' }
$count = 0
$xml = [xml](Get-Content -LiteralPath $report -Raw -Encoding UTF8)
# A clean report has no <file>, and @($null) still loops once: the filter drops that empty item.
foreach ($file in @($xml.pmd.file | Where-Object { $_ })) {
    foreach ($v in @($file.violation | Where-Object { $_ })) {
        $level = $levels[[int]$v.priority]
        if (!$level) { $level = 'info' }
        Write-ProblemLine $file.name ([int]$v.beginline) ([int]$v.begincolumn) $level $v.rule $v.'#text'
        $count++
    }
}
Write-Host "PMD: $count violations listed from $report"
