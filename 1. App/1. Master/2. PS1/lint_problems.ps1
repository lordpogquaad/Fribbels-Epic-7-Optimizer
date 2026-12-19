# Shared by lint_java.ps1 and lint_spotbugs.ps1 (dot-sourced): prints a finding as the one line shape the
# capture tool's Problems-panel reader takes, `<path>:<line>:<col>: <error|warning|info> <code> <message>`
# (the config repo's tools/tools/common-tools/problem-lines.mjs). The path is absolute and may hold spaces,
# dots and `&`: the reader ends it at the first `:<line>:<col>: <level> `.

# One line of free text: whitespace runs become a space, and a run that looks like the start of a problem
# line (`<n>:<n>: <level> `) gets its second colon spaced out, as problem-lines.mjs flatLine does.
function ConvertTo-FlatText([string]$Text) {
    $flat = ([regex]::Replace($Text, '\s+', ' ')).Trim()
    return [regex]::Replace($flat, '(?<=\d:\d{1,9}):(?=(?:error|warning|info) )', ' :')
}

# Writes one problem line to stdout. $Code holds no whitespace (a space would end the code early).
function Write-ProblemLine([string]$File, [int]$Line, [int]$Col, [string]$Level, [string]$Code, [string]$Message) {
    if ($Line -lt 1) { $Line = 1 }
    if ($Col -lt 1) { $Col = 1 }
    $rule = [regex]::Replace($Code.Trim(), '\s+', '_')
    if (!$rule) { $rule = 'unknown' }
    Write-Host ("{0}:{1}:{2}: {3} {4} {5}" -f $File, $Line, $Col, $Level, $rule, (ConvertTo-FlatText $Message))
}

# Stops the run when a report is missing or was not written by this run, so a failed or skipped tool can
# never read as a clean one. $StartedAt is taken before Maven starts.
function Assert-FreshReport([string]$Path, [datetime]$StartedAt) {
    if (!(Test-Path -LiteralPath $Path)) {
        Write-Error "Report not found: $Path - the tool did not write it, so no findings can be listed."
        exit 1
    }
    $written = (Get-Item -LiteralPath $Path).LastWriteTime
    if ($written -lt $StartedAt.AddSeconds(-2)) {
        Write-Error "Report is older than this run ($written, run started $StartedAt): $Path - not listing stale findings."
        exit 1
    }
}
