@echo off
cd /d "%~dp0..\.."
title Pog E7 Optimizer - Dev
REM CLI_NODE, CLI_NPM and JAVA_HOME come from the user/machine environment. Only an undefined one takes
REM the fallback set below; one set to a missing folder is kept, and the preflight reports node or the JDK.
if not defined CLI_NODE set "CLI_NODE=C:\Users\Marcus\.CLI\Node"
if not defined CLI_NPM set "CLI_NPM=C:\Users\Marcus\.CLI\Npm"
set "PATH=%CLI_NODE%;%CLI_NPM%;%APPDATA%\npm;%PATH%"
if not defined JAVA_HOME set "JAVA_HOME=C:\Program Files\Java\latest\jdk-27"

REM --- Separate-process logging controls. The renderer switchboard is 5. Dev Only\LogControl.js;
REM     these env vars control the processes that cannot read it. Defaults = current behavior. ---
set "E7_BUILD_QUIET="
set "E7_SCANNER_DEBUG="
REM     E7_FILE_LOG=0 disables the main process's half of the 5. Dev Only\logs\latest.log
REM     file sink (5. Dev Only\FileLog.js); the renderer's half is FLAGS.fileLog in
REM     LogControl.js. Default (unset) = ON, unlike the two switches above.
set "E7_FILE_LOG="

REM --- Preflight: fail loudly (with a fixable message) if package.json, node.exe or the JDK is missing ---
if not exist "package.json" (
    echo.
    echo ERROR: package.json not found in "%CD%".
    echo        This script must run from the "1. App" folder ^(has the layout moved?^).
    pause
    exit /b 1
)
if not exist "%CLI_NODE%\node.exe" (
    echo.
    echo ERROR: Node not found at "%CLI_NODE%\node.exe".
    echo        Point the CLI_NODE variable at the folder holding node.exe.
    pause
    exit /b 1
)
if not exist "%JAVA_HOME%\bin\java.exe" (
    echo.
    echo ERROR: Java 27 JDK not found at "%JAVA_HOME%".
    echo        Point the JAVA_HOME variable at a JDK 27 folder.
    pause
    exit /b 1
)

call yarn dev
if %errorlevel% neq 0 (
    echo.
    echo ERROR: yarn dev failed with code %errorlevel%
    pause
)
