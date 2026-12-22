@echo off
chcp 65001 >nul
cd /d "%~dp0"
echo.
echo ===== Linkcom - Push latest code to GitHub =====
echo.
git add -A
git commit -m "Update site content (%date% %time%)"
git push
echo.
echo ===== DONE - https://github.com/1234567819kKkhalil/linkcom-website =====
pause
