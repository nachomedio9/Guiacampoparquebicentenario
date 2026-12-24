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
if ($notes.Count -ne 86) { throw "Se esperaban 86 especies, se encontraron $($notes.Count)." }
$json = $notes | ConvertTo-Json -Depth 3
Set-Content -LiteralPath (Join-Path $PSScriptRoot 'fichas-csv.js') -Encoding utf8 -Value "window.GUIDE_FIELD_NOTES = $json;"
