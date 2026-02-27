# 启动后端服务 (在新窗口中)
Write-Host "正在启动后端服务..."
Start-Process powershell -ArgumentList "-NoExit", "-Command", "cd server; npm run dev"

# 启动前端服务 (在当前窗口中)
Write-Host "正在启动前端服务..."
npm run dev