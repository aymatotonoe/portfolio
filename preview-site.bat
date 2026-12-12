@echo off
setlocal
cd /d "%~dp0" || goto :failed

set "preview_npm=npm.cmd"
where.exe /q npm.cmd && goto :ready

set "preview_runtime=%ProgramFiles%\nodejs"
if not exist "%preview_runtime%\npm.cmd" set "preview_runtime=%TEMP%\maya-portfolio-node-v24.24.0\node-v24.24.0-win-x64"
if not exist "%preview_runtime%\npm.cmd" (
  echo Node.js and npm were not found. Install Node.js 22.12 or newer and try again.
  goto :failed
)
set "PATH=%preview_runtime%;%PATH%"
set "preview_npm=%preview_runtime%\npm.cmd"

:ready
if not exist "node_modules\.bin\astro.cmd" (
  call "%preview_npm%" ci --no-audit --no-fund
  if errorlevel 1 goto :failed
)

call "%preview_npm%" run dev -- --host 127.0.0.1 --open
if errorlevel 1 goto :failed
exit /b 0

:failed
echo Unable to start the portfolio preview. See the message above.
pause
exit /b 1
