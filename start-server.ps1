# Start a local static server for the Crypto website.
# Usage: right-click and run in PowerShell or execute from the website folder.

$sitePath = Split-Path -Parent $MyInvocation.MyCommand.Path
Set-Location -Path $sitePath
Write-Host "Starting local server at http://localhost:8000" -ForegroundColor Green
python -m http.server 8000
