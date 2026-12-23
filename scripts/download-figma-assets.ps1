# Downloads every Figma MCP asset referenced by get_design_context into public/assets/design-0X
# and writes a manifest (variable name -> local file -> figma hash). Read-only against Figma.
param(
  [string]$StepsDir = "C:\Users\Admin\.gemini\antigravity\brain\857eae39-e85c-46ba-a1ae-417bdfa02f0b\.system_generated\steps",
  [string]$Root = "E:\Moiz\DNA"
)
$map = @{ "design-01" = "45"; "design-02" = "46" }
foreach ($design in $map.Keys) {
  $src = Get-Content (Join-Path $StepsDir "$($map[$design])\output.txt") -Raw
  $prefix = ([regex]::Match($src, 'const assetPathPrefix = "([^"]+)"')).Groups[1].Value
  $dest = Join-Path $Root "public\assets\$design"
  New-Item -ItemType Directory -Force $dest | Out-Null
  $manifest = @()
  foreach ($m in [regex]::Matches($src, 'const (\w+) = `\$\{assetPathPrefix\}/([0-9a-f]+)\.(png|svg|jpg|webp)`')) {
    $var = $m.Groups[1].Value; $hash = $m.Groups[2].Value; $ext = $m.Groups[3].Value
    # img4WhiteDna12 -> 4-white-dna-12 ; imgImageTheSourceHoodie -> image-the-source-hoodie
    $slug = ($var -replace '^img', '') -creplace '([a-z0-9])([A-Z])', '$1-$2' -creplace '([A-Za-z])(\d)', '$1-$2'
    $slug = $slug.ToLower().Trim('-')
    if (-not $slug) { $slug = $hash }
    $file = "$slug.$ext"
    $out = Join-Path $dest $file
    curl.exe -s -f -L -o $out "$prefix/$hash.$ext"
    $size = if (Test-Path $out) { (Get-Item $out).Length } else { 0 }
    $manifest += [pscustomobject]@{ variable = $var; file = "/assets/$design/$file"; figmaHash = $hash; bytes = $size }
  }
  $manifest | ConvertTo-Json -Depth 3 | Set-Content (Join-Path $dest "manifest.json") -Encoding UTF8
  "$design : $($manifest.Count) assets, failed: $(@($manifest | ? { $_.bytes -eq 0 }).Count)"
}
