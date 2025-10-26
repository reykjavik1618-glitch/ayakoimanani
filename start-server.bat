@echo off
chcp 65001 > nul
echo ========================================
echo   いまなにしてる？開発サーバー起動
echo ========================================
echo.

cd /d "%~dp0"

REM Node.jsのパスを追加
set PATH=%PATH%;C:\Program Files\nodejs\

echo Node.jsのバージョンを確認中...
node --version
if errorlevel 1 (
    echo.
    echo [エラー] Node.jsがインストールされていません。
    echo https://nodejs.org/ からインストールしてください。
    echo.
    pause
    exit /b 1
)

echo.
echo サーバーを起動しています...
echo.

node server.js

pause



