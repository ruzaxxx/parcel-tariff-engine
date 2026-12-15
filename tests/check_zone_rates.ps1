$path = Join-Path $PSScriptRoot '..\src\zone_rates.txt'
if (-not (Test-Path $path)) {
    Write-Host 'FAIL: zone_rates.txt not found'
    exit 1
}
$prev = 0
foreach ($line in Get-Content $path) {
    if ($line -match '^zone(\d+)=(\d+)$') {
        $zone = [int]$Matches[1]
        $rate = [int]$Matches[2]
        if ($rate -le $prev) {
            Write-Host "FAIL: zone$zone rate $rate is not greater than previous rate $prev"
            exit 1
        }
        $prev = $rate
    }
}
Write-Host 'OK: zone rates grow with distance'
exit 0