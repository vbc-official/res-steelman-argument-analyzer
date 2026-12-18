import fs from "node:fs";
import path from "node:path";

export interface SkillInputSpec {
  field: string;
  detail: string;
}

export interface WorkflowStepSpec {
  stepTitle: string;
  actions: string[];
}

export interface SkillSpecification {
  id: string;
  slug: string;
  title: string;
  description: string;
  category: string;
  language: string;
  inputsRequired: SkillInputSpec[];
  workflowSteps: WorkflowStepSpec[];
  rules: string[];
  pitfalls: string[];
  checklist: string[];
}

export interface ValidationSummary {
  slug: string;
  ready: boolean;
  readinessPercent: number;
  presentFields: string[];
  missingFields: string[];
}

export const SKILL_SPEC: SkillSpecification = {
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

export function createInputTemplate(): Record<string, string> {
  const template: Record<string, string> = {};
  for (const item of SKILL_SPEC.inputsRequired) {
    template[item.field] = "";
  }
  return template;
}

export function validateSkillInput(payload: Record<string, unknown>): ValidationSummary {
  const presentFields: string[] = [];
  const missingFields: string[] = [];
  for (const item of SKILL_SPEC.inputsRequired) {
    const raw = payload[item.field];
    const hasValue = raw !== undefined && raw !== null && String(raw).trim().length > 0;
    if (hasValue) presentFields.push(item.field);
    else missingFields.push(item.field);
  }
  const total = SKILL_SPEC.inputsRequired.length;
  const readinessPercent = total > 0 ? Math.round((presentFields.length / total) * 1000) / 10 : 100;
  return { slug: SKILL_SPEC.slug, ready: missingFields.length === 0, readinessPercent, presentFields, missingFields };
}

function runCli(): void {
  const args = process.argv.slice(2);
  if (args.includes("--checklist")) {
    console.log(SKILL_SPEC.checklist.map((item, idx) => `${idx + 1}. [ ] ${item}`).join("\n"));
    return;
  }
  const tplIdx = args.indexOf("--template");
  if (tplIdx !== -1 && args[tplIdx + 1]) {
    const outPath = path.resolve(args[tplIdx + 1]);
    fs.writeFileSync(outPath, JSON.stringify(createInputTemplate(), null, 2) + "\n", "utf8");
    console.log("Wrote template:", outPath);
    return;
  }
  const valIdx = args.indexOf("--validate");
  if (valIdx !== -1 && args[valIdx + 1]) {
    const parsed = JSON.parse(fs.readFileSync(path.resolve(args[valIdx + 1]), "utf8")) as Record<string, unknown>;
    const result = validateSkillInput(parsed);
    console.log(JSON.stringify(result, null, 2));
    if (!result.ready) process.exitCode = 2;
    return;
  }
  console.log(JSON.stringify({
    id: SKILL_SPEC.id,
    slug: SKILL_SPEC.slug,
    title: SKILL_SPEC.title,
    category: SKILL_SPEC.category,
    inputs: SKILL_SPEC.inputsRequired.map((x) => x.field),
  }, null, 2));
}

if (process.argv[1] && process.argv[1].endsWith("skill_runner.ts")) {
  runCli();
}
