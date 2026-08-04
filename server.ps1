# Simple PowerShell HTTP Server (Supports PC & Mobile HP Access on LAN)
$port = 3000
$folder = $PSScriptRoot
if (-not $folder -or -not (Test-Path $folder)) { 
    $folder = "C:\Users\IDEAPAD 5\.gemini\antigravity-ide\scratch\sekolah-absensi-app" 
}

$localIPs = [System.Net.Dns]::GetHostAddresses([System.Net.Dns]::GetHostName()) | 
    Where-Object { $_.AddressFamily -eq 'InterNetwork' -and $_.IPAddressToString -notlike '127.*' }

try {
    $listener = New-Object System.Net.Sockets.TcpListener ([System.Net.IPAddress]::Any, $port)
    $listener.Start()
    
    Write-Host ""
    Write-Host "==========================================================" -ForegroundColor Green
    Write-Host "  SERVER ABSENSI BERHASIL BERJALAN! (PORT $port)" -ForegroundColor Green
    Write-Host "==========================================================" -ForegroundColor Green
    Write-Host "Akses dari Komputer (PC / Laptop):" -ForegroundColor Yellow
    Write-Host " -> http://localhost:$port/" -ForegroundColor Cyan
    Write-Host " -> http://127.0.0.1:$port/" -ForegroundColor Cyan
    Write-Host ""
    Write-Host "Akses dari HP (Pastikan HP & PC Terhubung Wi-Fi yang Sama):" -ForegroundColor Yellow
    if ($localIPs.Count -gt 0) {
        foreach ($ip in $localIPs) {
            Write-Host " -> http://$($ip.IPAddressToString):$port/" -ForegroundColor Green -NoNewline
            Write-Host "  <-- Buka link ini di browser HP Anda!" -ForegroundColor Yellow
        }
    } else {
        Write-Host " -> Cek IP Komputer via ipconfig di Command Prompt" -ForegroundColor Red
    }
    Write-Host "==========================================================" -ForegroundColor Green
    Write-Host "Tekan Ctrl+C untuk menghentikan server.`n" -ForegroundColor Gray

    while ($true) {
        $client = $listener.AcceptTcpClient()
        $stream = $client.GetStream()
        $reader = New-Object System.IO.StreamReader($stream)
        $requestLine = $reader.ReadLine()
        
        if ($requestLine) {
            $tokens = $requestLine.Split(' ')
            if ($tokens.Length -ge 2) {
                $rawPath = $tokens[1].Split('?')[0]
                if ($rawPath -eq "/") { $rawPath = "/index.html" }
                $cleanPath = [System.Uri]::UnescapeDataString($rawPath).TrimStart('/')
                $filePath = Join-Path $folder $cleanPath

                if (Test-Path $filePath -PathType Leaf) {
                    $bytes = [System.IO.File]::ReadAllBytes($filePath)
                    $ext = [System.IO.Path]::GetExtension($filePath).ToLower()
                    $contentType = switch ($ext) {
                        ".html" { "text/html; charset=utf-8" }
                        ".css"  { "text/css; charset=utf-8" }
                        ".js"   { "application/javascript; charset=utf-8" }
                        ".json" { "application/json; charset=utf-8" }
                        ".png"  { "image/png" }
                        ".jpg"  { "image/jpeg" }
                        ".svg"  { "image/svg+xml" }
                        default { "application/octet-stream" }
                    }
                    $header = "HTTP/1.1 200 OK`r`nContent-Type: $contentType`r`nContent-Length: $($bytes.Length)`r`nConnection: close`r`n`r`n"
                    $headerBytes = [System.Text.Encoding]::UTF8.GetBytes($header)
                    $stream.Write($headerBytes, 0, $headerBytes.Length)
                    $stream.Write($bytes, 0, $bytes.Length)
                } else {
                    $notFound = "404 Not Found"
                    $notFoundBytes = [System.Text.Encoding]::UTF8.GetBytes($notFound)
                    $header = "HTTP/1.1 404 Not Found`r`nContent-Type: text/plain`r`nContent-Length: $($notFoundBytes.Length)`r`nConnection: close`r`n`r`n"
                    $headerBytes = [System.Text.Encoding]::UTF8.GetBytes($header)
                    $stream.Write($headerBytes, 0, $headerBytes.Length)
                    $stream.Write($notFoundBytes, 0, $notFoundBytes.Length)
                }
            }
        }
        $stream.Close()
        $client.Close()
    }
} finally {
    if ($listener) { $listener.Stop() }
}
