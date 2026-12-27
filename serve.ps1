$port = 8000
$listener = New-Object System.Net.HttpListener
$listener.Prefixes.Add("http://localhost:$port/")
$listener.Start()
Write-Host "Server started at http://localhost:$port/"
Write-Host "Press Ctrl+C to stop the server."

$currentDir = (Get-Item .).FullName

try {
    while ($listener.IsListening) {
        $context = $listener.GetContext()
        $request = $context.Request
        $response = $context.Response
        
        $urlPath = $request.Url.LocalPath
        # Prevent path traversal
        if ($urlPath -match "\.\.") {
            $response.StatusCode = 400
            $response.Close()
            continue
        }
        
        # Map URL to local file path
        # Remove leading slash and replace slashes
        $relPath = $urlPath.Replace('/', '\').TrimStart('\')
        $filePath = [System.IO.Path]::GetFullPath([System.IO.Path]::Combine($currentDir, $relPath))
        
        # Ensure the file is inside the workspace directory
        if (-not $filePath.StartsWith($currentDir)) {
            $response.StatusCode = 403
            $response.Close()
            continue
        }
        
        # If directory, look for index.html
        if (Test-Path $filePath -PathType Container) {
            $filePath = [System.IO.Path]::Combine($filePath, "index.html")
        }
        
        if (Test-Path $filePath -PathType Leaf) {
            $bytes = [System.IO.File]::ReadAllBytes($filePath)
            
            # Determine content type
            $ext = [System.IO.Path]::GetExtension($filePath).ToLower()
            $contentType = "application/octet-stream"
            switch ($ext) {
                ".html" { $contentType = "text/html; charset=utf-8" }
                ".css" { $contentType = "text/css; charset=utf-8" }
                ".js" { $contentType = "application/javascript; charset=utf-8" }
                ".png" { $contentType = "image/png" }
                ".jpg" { $contentType = "image/jpeg" }
                ".jpeg" { $contentType = "image/jpeg" }
                ".gif" { $contentType = "image/gif" }
                ".svg" { $contentType = "image/svg+xml" }
                ".ico" { $contentType = "image/x-icon" }
                ".json" { $contentType = "application/json; charset=utf-8" }
                ".woff" { $contentType = "font/woff" }
                ".woff2" { $contentType = "font/woff2" }
                ".ttf" { $contentType = "font/ttf" }
            }
            
            $response.ContentType = $contentType
            $response.ContentLength64 = $bytes.Length
            $response.OutputStream.Write($bytes, 0, $bytes.Length)
        } else {
            $response.StatusCode = 404
            $bytes = [System.Text.Encoding]::UTF8.GetBytes("404 Not Found: " + $urlPath)
            $response.ContentLength64 = $bytes.Length
            $response.OutputStream.Write($bytes, 0, $bytes.Length)
        }
        $response.Close()
    }
} catch {
    Write-Error $_
} finally {
    $listener.Stop()
    Write-Host "Server stopped."
}
