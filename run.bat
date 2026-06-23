@echo off
title Tasya Journey Local Server
echo ===================================================
echo   TASYA JOURNEY — Local Server Launcher
echo ===================================================
echo.
echo [1/2] Membuka browser ke http://127.0.0.1:3000...
start "" "http://127.0.0.1:3000"
echo.
echo [2/2] Menjalankan local server...
echo (Tekan Ctrl + C di terminal ini untuk mematikan server)
echo.
npx http-server journey-to-you -p 3000 -c-1 --cors
pause
