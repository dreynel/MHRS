@echo off
setlocal enabledelayedexpansion
cd /d "%~dp0"

title MHRS - Local Development Server

set "PORT=8000"
set "OPEN_BROWSER=1"

:: Parse optional arguments: run.bat [port] [--no-browser]
for %%A in (%*) do (
    if /I "%%A"=="--no-browser" (
        set "OPEN_BROWSER=0"
    ) else (
        set "PORT=%%A"
    )
)

echo ============================================================
echo   ISAT U Dumangas Mini Hotel Reservation System (MHRS)
echo   Starting Local Server...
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
    pause
    exit /b 1
)

echo [INFO] Using PHP: %PHP_EXE%

:: 2. Run safe DB migration & environment check before starting
call "%~dp0migrate.bat" --safe
if %errorlevel% neq 0 (
    echo.
    echo [ERROR] Database check/migration failed.
    echo         Make sure MySQL is started in XAMPP Control Panel or Windows Services,
    echo         then check your credentials in .env and try again.
    echo.
    pause
    exit /b 1
)

echo.
echo ============================================================
echo   Guest Portal : http://127.0.0.1:%PORT%/
echo   Admin Portal : http://127.0.0.1:%PORT%/admin/
echo   Press Ctrl+C to stop the server.
echo ============================================================
echo.

if "%OPEN_BROWSER%"=="1" (
    start "" "http://127.0.0.1:%PORT%/"
)

call "%PHP_EXE%" -S 127.0.0.1:%PORT% -t "%CD%"
exit /b !errorlevel!
