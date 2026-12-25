# Sets $env:JAVA_HOME for the backend scripts (dot-source it: `. "$PSScriptRoot\java_home.ps1"`). A
# JAVA_HOME this process lacks (or holds blank) is read from the Windows environment store, user then
# machine; when neither holds it, the process ends with exit 1 and one line naming the variable.
# A value naming a missing folder is kept: the caller checks the folder and reports a missing JDK.
if ([string]::IsNullOrWhiteSpace($env:JAVA_HOME)) {
    $env:JAVA_HOME = [Environment]::GetEnvironmentVariable('JAVA_HOME', 'User')
    if ([string]::IsNullOrWhiteSpace($env:JAVA_HOME)) {
        $env:JAVA_HOME = [Environment]::GetEnvironmentVariable('JAVA_HOME', 'Machine')
    }
    if ([string]::IsNullOrWhiteSpace($env:JAVA_HOME)) {
        # A throw stops the calling script too (`exit` in a dot-sourced file would leave only this file)
        # and keeps an interactive terminal open; under `pwsh -File` the exit code is 1.
        throw 'java_home.ps1: the location variable JAVA_HOME is not set (process environment or Windows). Set it, then run again.'
    }
}
