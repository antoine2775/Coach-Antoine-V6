@echo off
chcp 65001 >nul
title Coach Antoine V6.3.6 Stable
cd /d "%~dp0"
echo.
echo ========================================
echo   COACH ANTOINE V6.3.6 STABLE
echo ========================================
echo.
if not exist node_modules (
  echo Installation des dependances...
  call npm install
  if errorlevel 1 (
    echo.
    echo ERREUR : l'installation a echoue.
    pause
    exit /b 1
  )
)
echo.
echo Demarrage de l'application...
echo Ouvrez ensuite : http://localhost:5173/
echo.
call npm run dev
pause
