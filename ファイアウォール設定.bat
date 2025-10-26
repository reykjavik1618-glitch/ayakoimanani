@echo off
chcp 65001 > nul
echo ========================================
echo   Windowsファイアウォール設定
echo ========================================
echo.
echo Node.jsサーバー（ポート3000）への
echo 外部アクセスを許可します。
echo.
echo ※ 管理者権限が必要です
echo.
pause

netsh advfirewall firewall add rule name="Node.js Server Port 3000" dir=in action=allow protocol=TCP localport=3000

echo.
echo ========================================
echo   設定完了！
echo ========================================
echo.
echo チームメンバーは以下のURLでアクセスできます：
echo http://192.168.212.100:3000
echo.
pause

