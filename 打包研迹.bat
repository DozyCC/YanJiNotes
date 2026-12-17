@echo off
cd /d "%~dp0web"
if not exist "node_modules\" call npm install
call npm run dist:win
echo.
echo 完成。安装包 / 便携 exe 在 web\release\
pause
