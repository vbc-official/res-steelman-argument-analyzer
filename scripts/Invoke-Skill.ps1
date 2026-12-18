<#
.SYNOPSIS
PowerShell runner for standalone skill repository res-steelman-argument-analyzer.
#>
[CmdletBinding()]
param(
    [ValidateSet('Info', 'Checklist', 'Template', 'Validate', 'InstallLocal')]
    [string]$Mode = 'Info',
    [string]$Path = '',
    [string]$TargetDir = '.agents/skills/res-steelman-argument-analyzer'
)

$ErrorActionPreference = 'Stop'
$SkillId = '464'
$SkillSlug = 'res-steelman-argument-analyzer'
$RepoUrl = 'https://github.com/vbc-official/res-steelman-argument-analyzer.git'

$RequiredInputs = @(
    @{ Field = 'Your Thesis or Proposal'; Detail = 'The core strategy, claim, or decision you want to stress-test.' },
    @{ Field = 'Opposing View or Objection'; Detail = 'The rival perspective, critic''s claim, or alternative strategy (even if initially poorly stated).' },
    @{ Field = 'Shared Goals or Criteria'; Detail = 'What both sides ultimately care about (e.g., long-term survival, customer trust, capital efficiency).' },
    @{ Field = 'Available Evidence'; Detail = 'Data, historical precedents, or market signals relevant to the debate.' }
)
$Checklist = @(
    'Charitable, persuasive steelman reconstruction of the opposing view.',
    'Identified crux disagreement(s) separating the two positions.',
    'Vulnerability audit showing which parts of your thesis were strengthened or revised.',
    'Decision-ready synthesis and evidence-backed response.'
)

switch ($Mode) {
    'Info' {
        [PSCustomObject]@{
            Id = $SkillId
            Slug = $SkillSlug
            Title = 'Steelmanning Opposing Arguments to Stress-Test Strategy'
            Category = 'Research, Learning & Critical Thinking'
            RequiredInputs = $RequiredInputs.Count
            ChecklistItems = $Checklist.Count
            CloneCommand = "git clone $RepoUrl $TargetDir"
        } | Format-List
    }
    'Checklist' {
        for ($i = 0; $i -lt $Checklist.Count; $i++) {
            Write-Output ("{0}. [ ] {1}" -f ($i + 1), $Checklist[$i])
        }
    }
    'Template' {
        $outPath = if ($Path) { $Path } else { "$SkillSlug-input.json" }
        $tpl = [ordered]@{}
        foreach ($item in $RequiredInputs) { $tpl[$item.Field] = '' }
        $tpl | ConvertTo-Json -Depth 4 | Set-Content -Path $outPath -Encoding UTF8
        Write-Output "Created template at $outPath"
    }
    'Validate' {
        if (-not $Path -or -not (Test-Path $Path)) { throw "Provide an existing JSON file via -Path." }
        $payload = Get-Content -Path $Path -Raw -Encoding UTF8 | ConvertFrom-Json
        $missing = @()
        $present = @()
        foreach ($item in $RequiredInputs) {
            $f = $item.Field
            $val = $payload.$f
            if ($null -eq $val -or [string]::IsNullOrWhiteSpace([string]$val)) { $missing += $f } else { $present += $f }
        }
        [PSCustomObject]@{ Skill = $SkillSlug; Ready = ($missing.Count -eq 0); Present = $present; Missing = $missing } | ConvertTo-Json -Depth 4
        if ($missing.Count -gt 0) { exit 2 }
    }
    'InstallLocal' {
        git clone $RepoUrl $TargetDir
    }
}
