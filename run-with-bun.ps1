# Add Bun to PATH for this session (Windows default install location)
$bunPath = Join-Path $env:USERPROFILE ".bun\bin"
if (Test-Path $bunPath) {
    $env:Path = "$bunPath;$env:Path"
    Write-Host "Bun added to PATH for this session." -ForegroundColor Green
    & bun install
    & bun run dev
} else {
    Write-Host "Bun not found at $bunPath" -ForegroundColor Red
    Write-Host "Install Bun first: irm https://bun.sh/install.ps1 | iex" -ForegroundColor Yellow
    exit 1
}
