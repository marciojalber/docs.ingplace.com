@echo off
setlocal enabledelayedexpansion
chcp 65001 >nul

if not "%~1" == "" goto :execute

echo No message infoed. Try:
echo scritps/git-merge "[MESSAGE]"
goto :end

:execute
set user_text=%~1
git add .
git commit -m "%user_text%"
git push origin main

:end
