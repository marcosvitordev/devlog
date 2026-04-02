$ErrorActionPreference = 'Stop'

$expectedDates = @(
  '2026-04-01', '2026-04-02', '2026-04-03', '2026-04-04', '2026-04-05',
  '2026-04-06', '2026-04-07', '2026-04-08', '2026-04-11', '2026-04-12',
  '2026-04-14', '2026-04-18', '2026-04-19', '2026-04-20', '2026-04-21',
  '2026-04-22', '2026-04-23', '2026-04-27', '2026-04-28',
  '2026-05-03', '2026-05-07', '2026-05-08', '2026-05-11', '2026-05-12',
  '2026-05-13', '2026-05-15', '2026-05-16', '2026-05-17', '2026-05-18',
  '2026-05-19', '2026-05-21', '2026-05-23', '2026-05-24', '2026-05-25',
  '2026-05-26', '2026-05-27', '2026-05-28', '2026-05-29', '2026-05-30',
  '2026-05-31',
  '2026-06-01', '2026-06-02', '2026-06-05', '2026-06-08', '2026-06-09',
  '2026-06-11', '2026-06-13', '2026-06-14', '2026-06-15', '2026-06-16',
  '2026-06-20', '2026-06-21', '2026-06-23', '2026-06-24', '2026-06-25',
  '2026-06-26', '2026-06-27'
)

$records = @(git log --pretty=format:'%aI|%cI|%H')
if ($LASTEXITCODE -ne 0) { throw 'Não foi possível ler o histórico Git.' }

$authorDates = @($records | ForEach-Object { ($_ -split '\|')[0].Substring(0, 10) } | Sort-Object -Unique)
$committerDates = @($records | ForEach-Object { ($_ -split '\|')[1].Substring(0, 10) } | Sort-Object -Unique)
$foundDates = @($expectedDates | Where-Object { $authorDates -contains $_ })
$missingDates = @($expectedDates | Where-Object { $authorDates -notcontains $_ })
$unexpectedDates = @($authorDates | Where-Object { $expectedDates -notcontains $_ })
$committerMismatch = @($expectedDates | Where-Object { $committerDates -notcontains $_ })
$invalidTimezone = @($records | Where-Object {
  $parts = $_ -split '\|'
  -not ($parts[0].EndsWith('-05:00') -and $parts[1].EndsWith('-05:00'))
})
$dateMismatch = @($records | Where-Object {
  $parts = $_ -split '\|'
  $parts[0].Substring(0, 10) -ne $parts[1].Substring(0, 10)
})
$sparseDates = @($expectedDates | Where-Object {
  $date = $_
  @($records | Where-Object { ($_ -split '\|')[0].StartsWith($date) }).Count -lt 4
})

Write-Output "Datas esperadas: $($expectedDates.Count)"
Write-Output "Datas encontradas: $($foundDates.Count)"
Write-Output "Datas faltantes: $($missingDates.Count)"
Write-Output "Total de commits: $($records.Count)"
Write-Output ''
Write-Output "Abril: $(@($foundDates | Where-Object { $_ -like '2026-04-*' }).Count)/19 datas"
Write-Output "Maio: $(@($foundDates | Where-Object { $_ -like '2026-05-*' }).Count)/21 datas"
Write-Output "Junho: $(@($foundDates | Where-Object { $_ -like '2026-06-*' }).Count)/17 datas"
Write-Output ''

if ($missingDates.Count -or $unexpectedDates.Count -or $committerMismatch.Count -or $invalidTimezone.Count -or $dateMismatch.Count -or $sparseDates.Count) {
  if ($missingDates.Count) { Write-Error "Datas faltantes: $($missingDates -join ', ')" }
  if ($unexpectedDates.Count) { Write-Error "Datas inesperadas: $($unexpectedDates -join ', ')" }
  if ($committerMismatch.Count) { Write-Error "CommitDate ausente: $($committerMismatch -join ', ')" }
  if ($invalidTimezone.Count) { Write-Error "Commits fora do timezone -05:00: $($invalidTimezone.Count)" }
  if ($dateMismatch.Count) { Write-Error "Commits com AuthorDate e CommitDate em dias diferentes: $($dateMismatch.Count)" }
  if ($sparseDates.Count) { Write-Error "Datas com menos de quatro commits: $($sparseDates -join ', ')" }
  exit 1
}

Write-Output 'OK - Todas as datas possuem commits.'
