# 重启开发服务器脚本

Write-Host "🛑 停止所有 Node.js 进程..." -ForegroundColor Yellow
Get-Process node -ErrorAction SilentlyContinue | Stop-Process -Force -ErrorAction SilentlyContinue
Start-Sleep -Seconds 2

Write-Host "🗑️  清理 .next 缓存..." -ForegroundColor Yellow
if (Test-Path ".next") {
    Remove-Item -Recurse -Force ".next" -ErrorAction SilentlyContinue
    Write-Host "✅ .next 目录已删除" -ForegroundColor Green
} else {
    Write-Host "ℹ️  .next 目录不存在" -ForegroundColor Blue
}

Write-Host "🚀 启动开发服务器..." -ForegroundColor Yellow
npm run dev

Write-Host "✅ 开发服务器已启动" -ForegroundColor Green
Write-Host "📱 访问: http://localhost:3000" -ForegroundColor Cyan

