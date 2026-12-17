# Real mouse clicks over CDP (Windows side; Chrome debug port stays on localhost).
# Run from WSL: powershell.exe -ExecutionPolicy Bypass -File "$(wslpath -w tools/clicktest.ps1)"
# Needs the site served at http://localhost:5930 (python3 -m http.server 5930 inside site/).
$ErrorActionPreference = 'Stop'
$base = 'http://localhost:5930'
$port = 9333
$prof = Join-Path $env:TEMP 'vogue-cdp-profile'
Remove-Item -Recurse -Force $prof -ErrorAction SilentlyContinue  # fresh localStorage each run
$chrome = Start-Process 'C:\Program Files\Google\Chrome\Application\chrome.exe' -PassThru -ArgumentList @(
  '--headless=new', "--remote-debugging-port=$port", "--user-data-dir=$prof", '--window-size=1440,1000', 'about:blank')

$targets = $null
for ($i = 0; $i -lt 30 -and -not $targets; $i++) {
  Start-Sleep -Milliseconds 500
  try { $targets = Invoke-RestMethod "http://localhost:$port/json" } catch {}
}
$page = $targets | Where-Object { $_.type -eq 'page' } | Select-Object -First 1
$ws = [System.Net.WebSockets.ClientWebSocket]::new()
$ws.ConnectAsync([Uri]$page.webSocketDebuggerUrl, [Threading.CancellationToken]::None).Wait()
$script:id = 0
$script:errors = @()

function Send-Cmd($method, $params = @{}) {
  $script:id++
  $msg = @{ id = $script:id; method = $method; params = $params } | ConvertTo-Json -Depth 10 -Compress
  $bytes = [Text.Encoding]::UTF8.GetBytes($msg)
  $ws.SendAsync([ArraySegment[byte]]::new($bytes), 'Text', $true, [Threading.CancellationToken]::None).Wait()
  while ($true) {
    $sb = [Text.StringBuilder]::new()
    do {
      $buf = [byte[]]::new(65536)
      $r = $ws.ReceiveAsync([ArraySegment[byte]]::new($buf), [Threading.CancellationToken]::None).Result
      [void]$sb.Append([Text.Encoding]::UTF8.GetString($buf, 0, $r.Count))
    } while (-not $r.EndOfMessage)
    $d = $sb.ToString() | ConvertFrom-Json
    if ($d.method -eq 'Runtime.exceptionThrown') { $script:errors += $d.params.exceptionDetails.exception.description }
    if ($d.id -eq $script:id) { return $d.result }
  }
}
function Eval($expr) { (Send-Cmd 'Runtime.evaluate' @{ expression = $expr; awaitPromise = $true; returnByValue = $true }).result.value }
function Go($path) { [void](Send-Cmd 'Page.navigate' @{ url = "$base$path" }); Start-Sleep -Milliseconds 3500 }
function Click($css, $text) {
  $t = if ($text) { "e.textContent.trim().toLowerCase()==='" + $text.ToLower() + "'" } else { 'true' }
  $p = Eval "(()=>{const e=[...document.querySelectorAll('$css')].find(e=>$t&&e.offsetParent);if(!e)return null;e.scrollIntoView({block:'center'});const b=e.getBoundingClientRect();return{x:b.x+b.width/2,y:b.y+b.height/2}})()"
  if (-not $p) { throw "not found: $css $text" }
  Start-Sleep -Milliseconds 400
  foreach ($type in 'mouseMoved', 'mousePressed', 'mouseReleased') {
    [void](Send-Cmd 'Input.dispatchMouseEvent' @{ type = $type; x = $p.x; y = $p.y; button = 'left'; clickCount = 1 })
  }
  Start-Sleep -Milliseconds 900
}
$script:fail = 0
function Check($name, $ok, $info = '') {
  if ($ok) { Write-Output "OK   $name $info" } else { $script:fail++; Write-Output "FAIL $name $info" }
}

try {
  [void](Send-Cmd 'Page.enable'); [void](Send-Cmd 'Runtime.enable')

  Go '/kolleksiya/'
  Click 'button' 'mermaid'
  $vis = Eval "location.search + ' ' + [...document.querySelectorAll('[data-grid] article a[href]')].map(a=>a.getAttribute('href').split('/').filter(Boolean).pop()).filter((v,i,a)=>a.indexOf(v)===i).join(',')"
  Check 'Mermaid filter' ($vis -match 'sil=mermaid' -and (($vis -split ' ')[1] -split ',').Count -eq 4 -and $vis -match 'sevil' -and $vis -match 'leman') $vis

  Go '/kolleksiya/sevil/'
  Click '[data-fav]' $null
  $favs = Eval 'JSON.stringify(Object.entries(localStorage))'
  Check 'heart adds to selections' ($favs -match 'd13|sevil') $favs.Substring(0, [Math]::Min(100, $favs.Length))
  $wa = Eval "[...document.querySelectorAll('a[href*=""wa.me""]')].map(a=>a.href).join(' ')"
  Check 'WhatsApp number' ($wa -match '994552775635' -and $wa -notmatch '994124405160') $wa.Substring(0, [Math]::Min(60, $wa.Length))

  Go '/secimlerim/'
  Check 'Selections page lists Sevil' ((Eval 'document.body.innerText') -match 'Sevil')

  Go '/'
  Click '[data-lang-cycle]' $null
  $h = Eval "document.documentElement.lang + ' | ' + document.body.innerText.slice(0, 5000)"
  Check 'Switch to English' ($h.StartsWith('en') -and $h -notmatch 'Cemal|Turkish') $h.Substring(0, 50).Replace("`n", ' ')

  Go '/elaqe/'
  $t = Eval 'document.body.innerText'
  Check 'Contact: address + phone' ($t -match '101E' -and $t -match '277 56 35')
  Check 'no JS errors' ($script:errors.Count -eq 0) ($script:errors -join ' | ')
} catch {
  $script:fail++; Write-Output "FAIL test crashed: $_"
} finally {
  Stop-Process -Id $chrome.Id -ErrorAction SilentlyContinue
  Get-Process chrome -ErrorAction SilentlyContinue | Where-Object { $_.CommandLine -like '*vogue-cdp-profile*' } | Stop-Process -ErrorAction SilentlyContinue
}
exit $script:fail
