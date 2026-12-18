#!/usr/bin/env python3
"""Python runner and input validator for res-steelman-argument-analyzer."""

import argparse
import json
import sys
from pathlib import Path
from typing import Any, Dict, List

SKILL_SPEC: Dict[str, Any] = json.loads(r"""{
  "id": "464",
  "slug": "res-steelman-argument-analyzer",
  "title": "Steelmanning Opposing Arguments to Stress-Test Strategy",
  "description": "Reconstructs the strongest, most charitable version of an opposing viewpoint or strategic objection to expose blind spots, sharpen reasoning, and build resilient decisions.",
  "category": "Research, Learning & Critical Thinking",
  "language": "en",
  "nd30Compliant": false,
  "inputsRequired": [
    {
      "field": "Your Thesis or Proposal",
      "detail": "The core strategy, claim, or decision you want to stress-test."
    },
    {
      "field": "Opposing View or Objection",
      "detail": "The rival perspective, critic's claim, or alternative strategy (even if initially poorly stated)."
    },
    {
      "field": "Shared Goals or Criteria",
      "detail": "What both sides ultimately care about (e.g., long-term survival, customer trust, capital efficiency)."
    },
    {
      "field": "Available Evidence",
      "detail": "Data, historical precedents, or market signals relevant to the debate."
    }
  ],
  "workflowSteps": [
    {
      "stepTitle": "Strip Strawmen and Weak Phrasing",
      "actions": [
        "Separate the opponent's core claim from emotional rhetoric, poor examples, or weak phrasing.",
        "Identify the legitimate underlying concern, constraint, or value driving their objection."
      ]
    },
    {
      "stepTitle": "Construct the Steelman Case",
      "actions": [
        "Rebuild the opposing argument using the strongest empirical evidence, clearest logic, and most plausible assumptions.",
        "Identify the exact conditions under which the opposing view would be completely right."
      ]
    },
    {
      "stepTitle": "Run the Ideological Turing Test Check",
      "actions": [
        "Verify that the steelman contains zero caricature, condescension, or hidden strawman premises.",
        "Pinpoint the exact crux (factual, value, or risk-tolerance disagreement) where your thesis and the steelman diverge."
      ]
    },
    {
      "stepTitle": "Stress-Test Your Thesis Against the Steelman",
      "actions": [
        "Evaluate where your original plan is genuinely vulnerable to the steelman's strongest points.",
        "Distinguish points you can decisively refute from points you must accommodate or hedge."
      ]
    },
    {
      "stepTitle": "Synthesize Upgraded Strategy and Rebuttal",
      "actions": [
        "Modify your proposal to close real vulnerabilities surfaced by the steelman.",
        "Document a crisp, respectful response addressing the crux disagreement with evidence."
      ]
    }
  ],
  "rules": [
    "Turing Test Rule: If an intelligent proponent of the opposing view would say 'that is not what I mean', the steelman is incomplete.",
    "Crux Isolation Rule: Every debate analysis must identify the single biggest empirical or assumption crux that would change your mind.",
    "Upgrade Mandate: A steelman exercise should result in at least one concrete improvement, hedge, or boundary condition added to your original plan."
  ],
  "pitfalls": [
    "Attacking the weakest or loudest version of an opponent's argument (strawmanning).",
    "Using steelmanning merely as a rhetorical warm-up without actually updating your own plan.",
    "Conflating factual disagreements (testable with data) with value disagreements (trade-offs between priorities)."
  ],
  "checklist": [
    "Charitable, persuasive steelman reconstruction of the opposing view.",
    "Identified crux disagreement(s) separating the two positions.",
    "Vulnerability audit showing which parts of your thesis were strengthened or revised.",
    "Decision-ready synthesis and evidence-backed response."
  ]
}""")


def build_template() -> Dict[str, str]:
    """Create starter JSON keyed by every required field."""
    return {item["field"]: "" for item in SKILL_SPEC["inputsRequired"]}


def validate_payload(payload: Dict[str, Any]) -> Dict[str, Any]:
    """Validate input JSON against required fields."""
    missing: List[str] = []
    present: List[str] = []
    for item in SKILL_SPEC["inputsRequired"]:
        field = item["field"]
        val = payload.get(field)
        if val is None or (isinstance(val, str) and not val.strip()):
            missing.append(field)
        else:
            present.append(field)
    total = len(SKILL_SPEC["inputsRequired"])
    score = round((len(present) / total) * 100, 1) if total else 100.0
    return {
        "skill": SKILL_SPEC["slug"],
        "ready": len(missing) == 0,
        "readinessPercent": score,
        "presentFields": present,
        "missingFields": missing,
    }


def render_runbook(payload: Dict[str, Any]) -> str:
    """Render structured Markdown runbook from supplied inputs."""
    lines = [
        f"# Runbook: [{SKILL_SPEC['id']}] {SKILL_SPEC['title']}",
        f"- Category: {SKILL_SPEC['category']}",
        "",
        "## Provided Inputs",
    ]
    for item in SKILL_SPEC["inputsRequired"]:
        field = item["field"]
        lines.append(f"- **{field}**: {payload.get(field, '<missing>')}")
    lines.append("")
    lines.append("## Workflow Steps")
    for idx, step in enumerate(SKILL_SPEC["workflowSteps"], start=1):
        lines.append(f"{idx}. **{step['stepTitle']}**")
        for act in step["actions"]:
            lines.append(f"   - {act}")
    lines.append("")
    lines.append("## Checklist")
    for chk in SKILL_SPEC["checklist"]:
        lines.append(f"- [ ] {chk}")
    return "\n".join(lines)


def main() -> int:
    parser = argparse.ArgumentParser(description=f"Runner for {SKILL_SPEC['slug']}")
    parser.add_argument("--info", action="store_true")
    parser.add_argument("--checklist", action="store_true")
    parser.add_argument("--template", metavar="FILE")
    parser.add_argument("--validate", metavar="FILE")
    parser.add_argument("--runbook", metavar="FILE")
    args = parser.parse_args()

    if args.template:
        out_path = Path(args.template)
        out_path.write_text(json.dumps(build_template(), indent=2, ensure_ascii=False) + "\n", encoding="utf-8")
        print(f"Wrote starter input template to {out_path}")
        return 0
    if args.validate:
        data = json.loads(Path(args.validate).read_text(encoding="utf-8"))
        report = validate_payload(data)
        print(json.dumps(report, indent=2, ensure_ascii=False))
        return 0 if report["ready"] else 2
    if args.runbook:
        data = json.loads(Path(args.runbook).read_text(encoding="utf-8"))
        print(render_runbook(data))
        return 0
    if args.checklist:
        for idx, chk in enumerate(SKILL_SPEC["checklist"], start=1):
            print(f"{idx}. [ ] {chk}")
        return 0

    print(json.dumps({
        "id": SKILL_SPEC["id"],
        "slug": SKILL_SPEC["slug"],
        "title": SKILL_SPEC["title"],
        "category": SKILL_SPEC["category"],
        "requiredInputCount": len(SKILL_SPEC["inputsRequired"]),
        "workflowStepCount": len(SKILL_SPEC["workflowSteps"]),
    }, indent=2, ensure_ascii=False))
    return 0


if __name__ == "__main__":
    sys.exit(main())
