#!/usr/bin/env bash
set -euo pipefail

SKILL_ID="464"
SKILL_SLUG="res-steelman-argument-analyzer"
REPO_URL="https://github.com/vbc-official/res-steelman-argument-analyzer.git"
SCRIPT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"

show_help() {
  cat <<EOF
Usage: bash scripts/quickstart.sh [--info | --inputs | --checklist | --template FILE | --validate FILE | --install DIR]
Skill: [${SKILL_ID}] ${SKILL_SLUG}
EOF
}

show_info() {
  printf 'Skill ID: %s\n' "${SKILL_ID}"
  printf 'Slug:     %s\n' "${SKILL_SLUG}"
  printf 'Repo:     %s\n' "${REPO_URL}"
}

show_inputs() {
  printf 'Required inputs for %s:\n' "${SKILL_SLUG}"
  printf '  - %s: %s\n' "Your Thesis or Proposal" "The core strategy, claim, or decision you want to stress-test."
  printf '  - %s: %s\n' "Opposing View or Objection" "The rival perspective, critic's claim, or alternative strategy (even if initially poorly stated)."
  printf '  - %s: %s\n' "Shared Goals or Criteria" "What both sides ultimately care about (e.g., long-term survival, customer trust, capital efficiency)."
  printf '  - %s: %s\n' "Available Evidence" "Data, historical precedents, or market signals relevant to the debate."
}

show_checklist() {
  printf 'Verification checklist for %s:\n' "${SKILL_SLUG}"
  printf '%s\n' "1. [ ] Charitable, persuasive steelman reconstruction of the opposing view."
  printf '%s\n' "2. [ ] Identified crux disagreement(s) separating the two positions."
  printf '%s\n' "3. [ ] Vulnerability audit showing which parts of your thesis were strengthened or revised."
  printf '%s\n' "4. [ ] Decision-ready synthesis and evidence-backed response."
}

MODE="${1:---info}"
case "${MODE}" in
  --help|-h) show_help ;;
  --info) show_info ;;
  --inputs) show_inputs ;;
  --checklist) show_checklist ;;
  --playbook)
    printf 'Workflow Playbook for %s:\n' "${SKILL_SLUG}"
  printf '%s\n' "1. Strip Strawmen and Weak Phrasing"
  printf '   - %s\n' "Separate the opponent's core claim from emotional rhetoric, poor examples, or weak phrasing."
  printf '   - %s\n' "Identify the legitimate underlying concern, constraint, or value driving their objection."
  printf '%s\n' "2. Construct the Steelman Case"
  printf '   - %s\n' "Rebuild the opposing argument using the strongest empirical evidence, clearest logic, and most plausible assumptions."
  printf '   - %s\n' "Identify the exact conditions under which the opposing view would be completely right."
  printf '%s\n' "3. Run the Ideological Turing Test Check"
  printf '   - %s\n' "Verify that the steelman contains zero caricature, condescension, or hidden strawman premises."
  printf '   - %s\n' "Pinpoint the exact crux (factual, value, or risk-tolerance disagreement) where your thesis and the steelman diverge."
  printf '%s\n' "4. Stress-Test Your Thesis Against the Steelman"
  printf '   - %s\n' "Evaluate where your original plan is genuinely vulnerable to the steelman's strongest points."
  printf '   - %s\n' "Distinguish points you can decisively refute from points you must accommodate or hedge."
  printf '%s\n' "5. Synthesize Upgraded Strategy and Rebuttal"
  printf '   - %s\n' "Modify your proposal to close real vulnerabilities surfaced by the steelman."
  printf '   - %s\n' "Document a crisp, respectful response addressing the crux disagreement with evidence."
    printf '\nRules & Guardrails:\n'
  printf '  * %s\n' "Turing Test Rule: If an intelligent proponent of the opposing view would say 'that is not what I mean', the steelman is incomplete."
  printf '  * %s\n' "Crux Isolation Rule: Every debate analysis must identify the single biggest empirical or assumption crux that would change your mind."
  printf '  * %s\n' "Upgrade Mandate: A steelman exercise should result in at least one concrete improvement, hedge, or boundary condition added to your original plan."
    ;;
  --template)
    OUT_FILE="${2:-input-template.json}"
    if command -v python >/dev/null 2>&1; then python "${SCRIPT_DIR}/run_skill.py" --template "${OUT_FILE}"; else node "${SCRIPT_DIR}/validate_skill.js" --template "${OUT_FILE}"; fi
    ;;
  --validate)
    IN_FILE="${2:?Missing input JSON file path}"
    if command -v python >/dev/null 2>&1; then python "${SCRIPT_DIR}/run_skill.py" --validate "${IN_FILE}"; else node "${SCRIPT_DIR}/validate_skill.js" --validate "${IN_FILE}"; fi
    ;;
  --install)
    TARGET_DIR="${2:-.agents/skills/${SKILL_SLUG}}"
    git clone "${REPO_URL}" "${TARGET_DIR}"
    ;;
  *)
    show_help
    exit 1
    ;;
esac
