# Sets $env:JAVA_HOME for the backend scripts (dot-source it: `. "$PSScriptRoot\java_home.ps1"`). It keeps
# the JAVA_HOME variable when that folder exists (a machine variable on Marcus's machine), else falls back
# to C:\Program Files\Java\latest\jdk-27, a junction the Oracle installer repoints at each 27.x patch.
# The caller checks the folder afterwards and reports a missing JDK.
if (-not ($env:JAVA_HOME -and (Test-Path $env:JAVA_HOME))) {
    $env:JAVA_HOME = 'C:\Program Files\Java\latest\jdk-27'
}
