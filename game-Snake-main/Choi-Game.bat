@echo off
title Neon Snake
cd /d "%~dp0"

:: 1. Launch Microsoft Edge in isolated App Mode with custom game profile
if exist "C:\Program Files (x86)\Microsoft\Edge\Application\msedge.exe" (
    start "" "C:\Program Files (x86)\Microsoft\Edge\Application\msedge.exe" --app="file:///%~dp0index.html" --user-data-dir="%~dp0.app_profile" --window-size=740,880
    exit
)

if exist "C:\Program Files\Microsoft\Edge\Application\msedge.exe" (
    start "" "C:\Program Files\Microsoft\Edge\Application\msedge.exe" --app="file:///%~dp0index.html" --user-data-dir="%~dp0.app_profile" --window-size=740,880
    exit
)

:: 2. Launch Google Chrome in isolated App Mode
if exist "C:\Program Files\Google\Chrome\Application\chrome.exe" (
    start "" "C:\Program Files\Google\Chrome\Application\chrome.exe" --app="file:///%~dp0index.html" --user-data-dir="%~dp0.app_profile" --window-size=740,880
    exit
)

if exist "C:\Program Files (x86)\Google\Chrome\Application\chrome.exe" (
    start "" "C:\Program Files (x86)\Google\Chrome\Application\chrome.exe" --app="file:///%~dp0index.html" --user-data-dir="%~dp0.app_profile" --window-size=740,880
    exit
)

:: 3. Fallback to default browser
start "" "%~dp0index.html"
exit
