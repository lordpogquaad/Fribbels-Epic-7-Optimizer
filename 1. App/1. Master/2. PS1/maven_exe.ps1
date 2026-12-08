# Sets $mvnExe for the backend scripts (dot-source it: `. "$PSScriptRoot\maven_exe.ps1"`). It is the
# machine Maven named by the CLI_MAVEN user variable when that folder holds bin\mvn.cmd (on Marcus's
# machine C:\Users\Marcus\.CLI\Maven), else the repo-local copy that build_backend.ps1 downloads into
# 3. Backend\2. Apache Maven on a machine without one. $mavenVersion and $mavenRepoDir drive that download.
$mavenVersion = '3.10.2'
$mavenRepoDir = Join-Path $PSScriptRoot '..\..\3. Backend\2. Apache Maven'
$machineMvn = if ($env:CLI_MAVEN) { Join-Path $env:CLI_MAVEN 'bin\mvn.cmd' } else { $null }
$mvnExe = if ($machineMvn -and (Test-Path $machineMvn)) { $machineMvn }
          else { Join-Path $mavenRepoDir "apache-maven-$mavenVersion\bin\mvn.cmd" }
