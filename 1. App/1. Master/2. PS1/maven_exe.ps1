# Defines Get-MavenExe for the backend scripts (dot-source it, then `$mvnExe = Get-MavenExe`). It returns
# the machine Maven when the folder the CLI_MAVEN user variable names holds bin\mvn.cmd, else the
# repo-local copy that build_backend.ps1 downloads into 3. Backend\2. Apache Maven on a machine without
# one. $mavenVersion and $mavenRepoDir drive that download.
$mavenVersion = '3.10.2'
$mavenRepoDir = Join-Path $PSScriptRoot '..\..\3. Backend\2. Apache Maven'
$repoMvn = Join-Path $mavenRepoDir "apache-maven-$mavenVersion\bin\mvn.cmd"

function Get-MavenExe {
    if ($env:CLI_MAVEN) {
        $machineMvn = Join-Path $env:CLI_MAVEN 'bin\mvn.cmd'
        if (Test-Path $machineMvn) { return $machineMvn }
    }
    return $repoMvn
}
