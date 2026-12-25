$ErrorActionPreference = 'Stop'
$csv = Join-Path (Split-Path $PSScriptRoot) 'Lista_de_especies_Parque_del_Bicentenario.csv'
$entries = Import-Csv -LiteralPath $csv -Delimiter ';'
$notes = [ordered]@{}
foreach ($entry in $entries) {
    $name = $entry.'Nombre científico'
    if (!$name -or !$entry.Descripción -or !$entry.Hábitat -or $notes.Contains($name)) {
        throw "Ficha incompleta o duplicada: $name"
    }
    $notes[$name] = [ordered]@{
        description = $entry.Descripción -replace '^(Longitud|Altura) orientativa: (.+?)\.', '$2.'
        habitat = $entry.Hábitat
    }
}
$speciesData = Get-Content -Raw -LiteralPath (Join-Path $PSScriptRoot 'species-data.js')
$scientificNames = [regex]::Matches($speciesData, '(?m)^\s*S\("[^"]+", "[^"]+", "([^"]+)"') |
    ForEach-Object { $_.Groups[1].Value }
$differences = Compare-Object -ReferenceObject @($scientificNames) -DifferenceObject @($notes.Keys)
if ($differences) { throw "El CSV y la guía tienen especies distintas: $($differences.InputObject -join ', ')." }
$json = $notes | ConvertTo-Json -Depth 3
Set-Content -LiteralPath (Join-Path $PSScriptRoot 'fichas-csv.js') -Encoding utf8 -Value "window.GUIDE_FIELD_NOTES = $json;"
