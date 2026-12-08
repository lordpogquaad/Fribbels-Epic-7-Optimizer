$ErrorActionPreference = "Stop"
$root = $PSScriptRoot
$backendRoot = "$root\..\..\3. Backend"
. "$PSScriptRoot\maven_exe.ps1"
# Junction the Oracle installer repoints at each 27.x patch, so patch updates need no edit here.
$env:JAVA_HOME = "C:\Program Files\Java\latest\jdk-27"

if (!(Test-Path $env:JAVA_HOME)) {
    Write-Error "JAVA_HOME not found: $env:JAVA_HOME`nInstall JDK 27 or update the path in this script (the portable JDK 25 fallback is F:\VSCode-Data\jdk\jdk-25.0.3+9, but pom.xml targets release 27)."
    exit 1
}

# No machine Maven (CLI_MAVEN) and no repo-local copy yet: download the repo-local one.
if (!(Test-Path $mvnExe)) {
    $mvnZip = Join-Path $mavenRepoDir "apache-maven-$mavenVersion-bin.zip"
    Write-Host "Downloading Maven $mavenVersion..."
    New-Item -ItemType Directory -Force -Path $mavenRepoDir | Out-Null
    Invoke-WebRequest -Uri "https://archive.apache.org/dist/maven/maven-3/$mavenVersion/binaries/apache-maven-$mavenVersion-bin.zip" -OutFile $mvnZip
    Write-Host "Extracting Maven..."
    Expand-Archive -Path $mvnZip -DestinationPath $mavenRepoDir -Force
    Remove-Item $mvnZip
    Write-Host "Maven ready."
}
else {
    Write-Host "Maven: $mvnExe"
}

# Build (runs the JUnit test suite as part of `package`; build fails if a test fails)
Write-Host "Building backend jar..."
Set-Location "$backendRoot\1. Source"
& $mvnExe clean package
# Native (mvn.cmd) failures only auto-throw under PS 7.3+ ($PSNativeCommandUseErrorActionPreference);
# this explicit check makes a failed build/test halt with a non-zero exit on every PowerShell version.
if ($LASTEXITCODE -ne 0) {
    Write-Error "Maven build failed (exit $LASTEXITCODE) - see output above. backend.jar NOT updated."
    exit 1
}

# Copy jar
$builtJar = "$backendRoot\1. Source\target\backend-1.0.2-jar-with-dependencies.jar"
$destJar = "$root\..\3. Jar\backend.jar"
if (Test-Path $builtJar) {
    Copy-Item $builtJar $destJar -Force
    Write-Host "SUCCESS: backend.jar updated at $destJar"
}
else {
    Write-Host "ERROR: built jar not found at $builtJar - backend.jar NOT updated."
    Get-ChildItem "$backendRoot\1. Source\target\*.jar" -ErrorAction SilentlyContinue
    exit 1
}
