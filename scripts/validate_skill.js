#!/usr/bin/env node
"use strict";

const fs = require("fs");
const path = require("path");

const SKILL_SPEC = {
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
};

function buildTemplate() {
  const tpl = {};
  for (const item of SKILL_SPEC.inputsRequired) {
    tpl[item.field] = "";
  }
  return tpl;
}

function validateInput(payload) {
  const present = [];
  const missing = [];
  for (const item of SKILL_SPEC.inputsRequired) {
    const val = payload[item.field];
    if (val === undefined || val === null || String(val).trim() === "") missing.push(item.field);
    else present.push(item.field);
  }
  const total = SKILL_SPEC.inputsRequired.length;
  const score = total > 0 ? Math.round((present.length / total) * 1000) / 10 : 100;
  return { slug: SKILL_SPEC.slug, ready: missing.length === 0, readinessPercent: score, presentFields: present, missingFields: missing };
}

function main() {
  const args = process.argv.slice(2);
  const tplIdx = args.indexOf("--template");
  if (tplIdx !== -1 && args[tplIdx + 1]) {
    const target = path.resolve(args[tplIdx + 1]);
    fs.writeFileSync(target, JSON.stringify(buildTemplate(), null, 2) + "\n", "utf8");
    console.log("Created template:", target);
    return;
  }
  const valIdx = args.indexOf("--validate");
  if (valIdx !== -1 && args[valIdx + 1]) {
    const result = validateInput(JSON.parse(fs.readFileSync(path.resolve(args[valIdx + 1]), "utf8")));
    console.log(JSON.stringify(result, null, 2));
    if (!result.ready) process.exitCode = 2;
    return;
  }
  if (args.includes("--checklist")) {
    SKILL_SPEC.checklist.forEach((item, i) => console.log(`${i + 1}. [ ] ${item}`));
    return;
  }
  console.log(JSON.stringify({
    id: SKILL_SPEC.id,
    slug: SKILL_SPEC.slug,
    title: SKILL_SPEC.title,
    category: SKILL_SPEC.category,
    requiredFields: SKILL_SPEC.inputsRequired.map((x) => x.field),
  }, null, 2));
}

if (require.main === module) {
  main();
}

module.exports = { SKILL_SPEC, buildTemplate, validateInput };
