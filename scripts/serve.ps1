param(
  [int]$Port = 5500
)

$Root = (Resolve-Path (Join-Path $PSScriptRoot "..")).Path
$Prefix = "http://localhost:$Port/"

$MimeTypes = @{
  ".html" = "text/html; charset=utf-8"
  ".css"  = "text/css; charset=utf-8"
  ".js"   = "application/javascript; charset=utf-8"
  ".json" = "application/json; charset=utf-8"
  ".png"  = "image/png"
  ".jpg"  = "image/jpeg"
  ".jpeg" = "image/jpeg"
  ".svg"  = "image/svg+xml"
  ".pdf"  = "application/pdf"
  ".ico"  = "image/x-icon"
}

$Listener = New-Object System.Net.HttpListener
$Listener.Prefixes.Add($Prefix)
$Listener.Start()

Write-Host "Serving $Root at $Prefix"

try {
  while ($Listener.IsListening) {
    $Context = $Listener.GetContext()
    $Request = $Context.Request
    $Response = $Context.Response

    try {
      $RawPath = [System.Uri]::UnescapeDataString($Request.Url.AbsolutePath)
      if ($RawPath -eq "/" -or [string]::IsNullOrWhiteSpace($RawPath)) {
        $RawPath = "/index.html"
      }

      $RelativePath = $RawPath.TrimStart("/").Replace("/", [System.IO.Path]::DirectorySeparatorChar)
      $Candidate = [System.IO.Path]::GetFullPath((Join-Path $Root $RelativePath))

      if (-not $Candidate.StartsWith($Root, [System.StringComparison]::OrdinalIgnoreCase) -or -not (Test-Path -LiteralPath $Candidate -PathType Leaf)) {
        $Response.StatusCode = 404
        $NotFound = [System.Text.Encoding]::UTF8.GetBytes("404 Not Found")
        $Response.OutputStream.Write($NotFound, 0, $NotFound.Length)
      } else {
        $Ext = [System.IO.Path]::GetExtension($Candidate).ToLowerInvariant()
        $Response.ContentType = if ($MimeTypes.ContainsKey($Ext)) { $MimeTypes[$Ext] } else { "application/octet-stream" }
        $Response.AddHeader("Cache-Control", "no-cache")
        $Bytes = [System.IO.File]::ReadAllBytes($Candidate)
        $Response.ContentLength64 = $Bytes.Length
        $Response.OutputStream.Write($Bytes, 0, $Bytes.Length)
      }
    } catch {
      $Response.StatusCode = 500
    } finally {
      $Response.OutputStream.Close()
    }
  }
} finally {
  $Listener.Stop()
  $Listener.Close()
}
