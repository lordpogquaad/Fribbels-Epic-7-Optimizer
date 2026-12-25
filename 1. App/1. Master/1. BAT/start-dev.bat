@echo off
cd /d "%~dp0..\.."
title Pog E7 Optimizer - Dev
REM CLI_NODE, CLI_NPM and JAVA_HOME come from the environment. One this process lacks is read from the
REM Windows environment store (user key, then machine key), and one neither holds stops the script. A
REM stored %OTHER% reference is expanded once from this process's environment. A variable set to a
REM missing folder is kept, and the preflight reports node or the JDK.
for %%V in (CLI_NODE CLI_NPM JAVA_HOME) do (
    if not defined %%V for /f "tokens=2,*" %%A in ('reg query "HKCU\Environment" /v %%V 2^>nul') do set "%%V=%%B"
    if not defined %%V for /f "tokens=2,*" %%A in ('reg query "HKLM\SYSTEM\CurrentControlSet\Control\Session Manager\Environment" /v %%V 2^>nul') do set "%%V=%%B"
)
call set "CLI_NODE=%CLI_NODE%"
call set "CLI_NPM=%CLI_NPM%"
call set "JAVA_HOME=%JAVA_HOME%"
if not defined CLI_NODE echo ERROR: the location variable CLI_NODE is not set (process environment or Windows). Set it, then run again.& pause & exit /b 1
if not defined CLI_NPM echo ERROR: the location variable CLI_NPM is not set (process environment or Windows). Set it, then run again.& pause & exit /b 1
if not defined JAVA_HOME echo ERROR: the location variable JAVA_HOME is not set (process environment or Windows). Set it, then run again.& pause & exit /b 1
set "PATH=%CLI_NODE%;%CLI_NPM%;%APPDATA%\npm;%PATH%"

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
