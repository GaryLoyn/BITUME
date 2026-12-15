<#
.SYNOPSIS
  Fabrique le ZIP de production de BITUME (git archive) et le contrôle avant tout dépôt Netlify.
.DESCRIPTION
  1. git archive applique les règles export-ignore de .gitattributes (docs, .md, mode Réalisateur...).
  2. Le ZIP est ensuite inspecté : la livraison est refusée (ZIP supprimé, code 1) s'il contient
     de la documentation interne, un fichier confidentiel, un fichier de développement ou le mode
     Réalisateur, ou s'il manque un fichier indispensable au jeu, à Supabase ou à Google.
  Le ZIP garde index.html à la racine : il se dépose tel quel sur Netlify (glisser-déposer).
.EXAMPLE
  .\scripts\export-production.ps1 -Ref main
  .\scripts\export-production.ps1 -Ref main -Out C:\Temp\BITUME-site.zip
  .\scripts\export-production.ps1 -Check .\un-zip-fait-a-la-main.zip     # contrôle seulement
#>
param(
  [string]$Ref = 'main',
  [string]$Out = 'BITUME-production.zip',
  [string]$Check = ''
)
$ErrorActionPreference = 'Stop'
Add-Type -AssemblyName System.IO.Compression.FileSystem

# Interdits : chemin dans le ZIP (expressions régulières)
$Interdits = [ordered]@{
  '^docs/'                                  = 'documentation interne'
  '\.md$'                                   = 'document Markdown interne'
  '(^|/)LORE_CONFIDENTIEL'                  = 'fichier confidentiel'
  '(^|/)realisateur14\.js$'                 = 'mode Réalisateur (développement)'
  '^scripts/'                               = 'script de développement'
  '^tests/'                                 = 'tests automatisés (développement)'
  '^\.github/'                              = 'automatisation GitHub (développement)'
  '(^|/)\.(git|env)'                        = 'fichier technique ou secret (.git, .env)'
  '\.(pem|key|p12|pfx)$'                    = 'clé privée'
  '(^|/)(secrets/|credentials[^/]*\.json$)' = 'fichier de secrets'
  '(^|/)node_modules/'                      = 'dépendances de développement'
  '(^|/)package(-lock)?\.json$'             = 'fichier npm de développement'
  '(^|/)(tests|parcours|verification)\.c?js$' = 'script de test'
  '(^|/)schema\.sql$'                       = 'schéma de base de données'
  '\.(zip|mp4|mov|log)$'                    = 'archive, vidéo ou journal'
}
# Indispensables : jeu, comptes Supabase, référencement Google
$Requis = @(
  'index.html','accueil.css','accueil.js','compte.js','favicon.png','bitume.jpg','Bangers.ttf','OFL.txt',
  'config.js','supabase.js','cloud.js','Supabase-LICENSE.txt','netlify.toml',
  'robots.txt','sitemap.xml','googlea0f4c3d4874a395e.html',
  'jeu/index.html','jeu/jeu.js','jeu/session.js','jeu/invite.js','jeu/style.css'
)
# Contenus interdits dans les fichiers texte (secrets Supabase, marque du mode Réalisateur)
# (de vraies clés, pas les simples mentions présentes dans la bibliothèque supabase.js)
$MotsInterdits = [ordered]@{
  'sb_secret_[A-Za-z0-9_\-]{16,}'                            = 'clé secrète Supabase'
  'eyJ[A-Za-z0-9_\-]+\.[A-Za-z0-9_\-]*c2VydmljZV9yb2xl'    = 'clé JWT service_role de Supabase'
  'realisateur14'                                           = 'référence au mode Réalisateur'
}

$cree = $false
if (-not $Check) {
  git rev-parse --verify --quiet "$Ref^{commit}" | Out-Null
  if ($LASTEXITCODE -ne 0) { Write-Host "Référence Git introuvable : $Ref" -ForegroundColor Red; exit 1 }
  if (Test-Path $Out) { Remove-Item $Out -Force }
  # --worktree-attributes : les règles de ce .gitattributes s'appliquent même à une branche qui ne l'a pas encore
  git archive --worktree-attributes --format=zip -o $Out $Ref
  if ($LASTEXITCODE -ne 0) { Write-Host 'git archive a échoué.' -ForegroundColor Red; exit 1 }
  $cree = $true
  $Check = $Out
}
if (-not (Test-Path $Check)) { Write-Host "ZIP introuvable : $Check" -ForegroundColor Red; exit 1 }

$erreurs = New-Object System.Collections.Generic.List[string]
$zip = [System.IO.Compression.ZipFile]::OpenRead((Resolve-Path $Check))
try {
  $noms = @($zip.Entries | Where-Object { $_.Name -ne '' } | ForEach-Object { $_.FullName -replace '\\','/' })
  foreach ($n in $noms) {
    foreach ($k in $Interdits.Keys) { if ($n -match $k) { $erreurs.Add("Interdit ($($Interdits[$k])) : $n") } }
  }
  foreach ($r in $Requis) { if ($noms -notcontains $r) { $erreurs.Add("Manquant (indispensable) : $r") } }
  if ($noms -notcontains 'index.html') { $erreurs.Add('index.html doit être à la racine du ZIP (glisser-déposer Netlify).') }

  $lire = { param($nom) $e = $zip.GetEntry($nom); if (-not $e) { return $null }
            $s = New-Object System.IO.StreamReader($e.Open(), [System.Text.Encoding]::UTF8); try { $s.ReadToEnd() } finally { $s.Close() } }
  foreach ($e in $zip.Entries) {
    if ($e.FullName -notmatch '\.(js|html|css|toml|json|txt|xml)$') { continue }
    $texte = & $lire $e.FullName
    foreach ($m in $MotsInterdits.Keys) { if ($texte -and $texte -match $m) { $erreurs.Add("Contenu interdit ($($MotsInterdits[$m])) dans $($e.FullName)") } }
  }
  $config = & $lire 'config.js'
  if ($config -and $config -notmatch 'https://[a-z0-9]+\.supabase\.co') { $erreurs.Add('config.js ne contient pas l''adresse du projet Supabase.') }

  # Chaque fichier appelé par les pages doit être dans le ZIP
  foreach ($page in @('index.html','jeu/index.html')) {
    $html = & $lire $page; if (-not $html) { continue }
    $dossier = if ($page.Contains('/')) { $page.Substring(0, $page.LastIndexOf('/') + 1) } else { '' }
    foreach ($m in [regex]::Matches($html, '(?:src|href)="([^"#?]+)')) {
      $lien = $m.Groups[1].Value
      if ($lien -match '^(https?:|data:|mailto:|//)' -or $lien -eq '/' -or $lien.EndsWith('/')) { continue }
      $chemin = if ($lien.StartsWith('/')) { $lien.TrimStart('/') } else { $dossier + $lien }
      $parts = New-Object System.Collections.Generic.List[string]
      foreach ($p in $chemin.Split('/')) { if ($p -eq '..') { if ($parts.Count) { $parts.RemoveAt($parts.Count - 1) } } elseif ($p -and $p -ne '.') { $parts.Add($p) } }
      $chemin = $parts -join '/'
      if ($noms -notcontains $chemin) { $erreurs.Add("Fichier appelé par $page absent du ZIP : $chemin") }
    }
  }
} finally { $zip.Dispose() }

if ($erreurs.Count) {
  Write-Host "LIVRAISON REFUSÉE ($($erreurs.Count) problème(s)) :" -ForegroundColor Red
  $erreurs | Sort-Object -Unique | ForEach-Object { Write-Host "  - $_" -ForegroundColor Red }
  if ($cree) { Remove-Item $Check -Force; Write-Host "Le ZIP $Check a été supprimé." -ForegroundColor Red }
  exit 1
}
$taille = [math]::Round((Get-Item $Check).Length / 1MB, 1)
Write-Host "ZIP prêt pour Netlify : $Check ($($noms.Count) fichiers, $taille Mo)" -ForegroundColor Green
Write-Host 'Aucune documentation interne, aucun fichier confidentiel ni de développement ; fichiers du jeu, de Supabase et de Google présents.'
exit 0
