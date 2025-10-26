# このファイルを右クリック → 「PowerShellで実行」
# または管理者権限のPowerShellで実行してください

Write-Host "========================================" -ForegroundColor Cyan
Write-Host "  ファイアウォール設定" -ForegroundColor Cyan
Write-Host "========================================" -ForegroundColor Cyan
Write-Host ""

# 管理者権限チェック
$isAdmin = ([Security.Principal.WindowsPrincipal] [Security.Principal.WindowsIdentity]::GetCurrent()).IsInRole([Security.Principal.WindowsBuiltInRole]::Administrator)

if (-not $isAdmin) {
    Write-Host "⚠️  管理者権限が必要です" -ForegroundColor Yellow
    Write-Host ""
    Write-Host "このファイルを右クリックして" -ForegroundColor Yellow
    Write-Host "「PowerShellで実行」を選択してください" -ForegroundColor Yellow
    Write-Host ""
    pause
    exit
}

Write-Host "✅ 管理者権限で実行中" -ForegroundColor Green
Write-Host ""

# ファイアウォールルールを追加
Write-Host "ファイアウォールルールを追加しています..." -ForegroundColor Cyan

try {
    # Node.jsのパスを確認
    $nodePath = "C:\Program Files\nodejs\node.exe"
    
    if (Test-Path $nodePath) {
        # 既存のルールを削除（存在する場合）
        netsh advfirewall firewall delete rule name="Node.js Server" 2>$null
        
        # 新しいルールを追加
        netsh advfirewall firewall add rule name="Node.js Server" dir=in action=allow program="$nodePath" enable=yes
        
        Write-Host ""
        Write-Host "✅ ファイアウォール設定完了！" -ForegroundColor Green
        Write-Host ""
        Write-Host "チームメンバーは以下のURLでアクセスできます：" -ForegroundColor Cyan
        Write-Host "http://192.168.212.100:3000" -ForegroundColor Yellow
        Write-Host ""
    } else {
        Write-Host "❌ Node.jsが見つかりません: $nodePath" -ForegroundColor Red
        Write-Host ""
    }
} catch {
    Write-Host "❌ エラーが発生しました: $_" -ForegroundColor Red
    Write-Host ""
}

pause

