@echo off
setlocal enabledelayedexpansion
cd /d "%~dp0"

title MHRS - Database Migration ^& Restructure

echo ============================================================
echo   ISAT U Dumangas Mini Hotel Reservation System (MHRS)
echo   Database Migration ^& Restructure Tool
echo ============================================================
echo.

:: 1. Locate PHP executable (prefer php.exe from PATH/XAMPP/Laragon, fallback to Herd/wrapper)
set "PHP_EXE="
where php.exe >nul 2>nul
if %errorlevel%==0 (
    for /f "delims=" %%P in ('where php.exe') do (
        if not defined PHP_EXE set "PHP_EXE=%%P"
    )
)
if not defined PHP_EXE if exist "C:\xampp\php\php.exe" set "PHP_EXE=C:\xampp\php\php.exe"
if not defined PHP_EXE if exist "D:\xampp\php\php.exe" set "PHP_EXE=D:\xampp\php\php.exe"
if not defined PHP_EXE if exist "E:\xampp\php\php.exe" set "PHP_EXE=E:\xampp\php\php.exe"
if not defined PHP_EXE if exist "C:\php\php.exe" set "PHP_EXE=C:\php\php.exe"
if not defined PHP_EXE (
    for /d %%D in ("C:\laragon\bin\php\php*") do (
        if exist "%%D\php.exe" set "PHP_EXE=%%D\php.exe"
    )
)
if not defined PHP_EXE (
    where php >nul 2>nul
    if !errorlevel!==0 (
        for /f "delims=" %%P in ('where php') do (
            if not defined PHP_EXE set "PHP_EXE=%%P"
        )
    )
)

if not defined PHP_EXE (
    echo [ERROR] PHP executable was not found on this laptop!
    echo         Please install XAMPP ^(C:\xampp or D:\xampp^) or add php.exe to PATH.
    echo.
    if "%~1"=="" pause
    exit /b 1
)

echo [INFO] Using PHP: %PHP_EXE%

:: 2. Ensure .env exists on a freshly pulled laptop
if not exist ".env" (
    if exist ".env.example" (
        copy /Y ".env.example" ".env" >nul
        echo [INFO] Created .env from .env.example ^(edit .env if your MySQL password differs^).
    )
)

:: 3. If arguments were passed (e.g. --fresh, --safe, --check), run non-interactively
if not "%~1"=="" (
    set "MIGRATE_ARG=%~1"
    if /I "%~1"=="--safe" set "MIGRATE_ARG="
    call "%PHP_EXE%" database\migrate.php !MIGRATE_ARG!
    exit /b !errorlevel!
)

:: 4. Interactive menu when double-clicked
echo.
echo Select migration mode:
echo   [1] Safe Migrate      - Create DB/tables ^& apply missing columns (keeps existing data)
echo   [2] Fresh Restructure - DROP ^& rebuild mhrs_db cleanly from database\mhrs_db.sql
echo   [3] Health Check      - Verify MySQL connection ^& schema only
echo   [4] Exit
echo.
set /p "CHOICE=Enter choice [1-4] (default 1): "
if "%CHOICE%"=="" set "CHOICE=1"

if "%CHOICE%"=="1" (
    call "%PHP_EXE%" database\migrate.php
) else if "%CHOICE%"=="2" (
    echo.
    echo [WARNING] This will DROP and rebuild the entire mhrs_db database!
    set /p "CONFIRM=Type YES to continue: "
    if /I "!CONFIRM!"=="YES" (
        call "%PHP_EXE%" database\migrate.php --fresh
    ) else (
        echo Cancelled.
        pause
        exit /b 0
    )
) else if "%CHOICE%"=="3" (
    call "%PHP_EXE%" database\migrate.php --check
) else (
    exit /b 0
)

set "EXIT_CODE=%errorlevel%"
echo.
if %EXIT_CODE%==0 (
    echo [DONE] Migration completed successfully.
) else (
    echo [FAILED] Migration exited with error code %EXIT_CODE%.
)
pause
exit /b %EXIT_CODE%
