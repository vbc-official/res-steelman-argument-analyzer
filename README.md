# Steelmanning Opposing Arguments to Stress-Test Strategy (Phản biện Steelman dựng phiên bản mạnh nhất của quan điểm đối lập)

> **Category / Danh mục:** Research, Learning & Critical Thinking | **Repository:** `vbc-official/res-steelman-argument-analyzer` | **License:** MIT

- **EN:** Reconstructs the strongest, most charitable version of an opposing viewpoint or strategic objection to expose blind spots, sharpen reasoning, and build resilient decisions.
- **VI:** **Phản biện Steelman dựng phiên bản mạnh nhất của quan điểm đối lập** - Tái cấu trúc phiên bản thuyết phục và thiện chí nhất của lập luận phản đối nhằm phơi bày điểm mù tư duy, mài sắc lập luận và tạo ra quyết định vững chắc hơn.

---

## 1. Overview & Core Capabilities / Tổng quan & Chức năng

This bilingual SEO skill equips AI agents and practitioners with a complete, repeatable execution workflow for **Steelmanning Opposing Arguments to Stress-Test Strategy** (**Phản biện Steelman dựng phiên bản mạnh nhất của quan điểm đối lập**):
1. **Input Schema Enforcement / Kiểm tra đầu vào:** Validates 4 required input fields before execution begins.
2. **Structured 5-Step Workflow / Quy trình 5 bước chuẩn:** Guides execution from discovery and standards checks through final deliverable generation.
3. **Guardrails & Quality Gate / Kiểm soát chất lượng:** Enforces domain rules, highlights common failure modes, and provides a 4-item verification checklist.

## 2. When to Use & Sample Prompts / Khi nào sử dụng & Câu lệnh mẫu

- Stress-testing a proposed strategy, product bet, or policy before presenting to a skeptical board or leadership team.
- Resolving polarized internal debates where teams are talking past each other or attacking strawmen.
- Evaluating a competitor's or critic's thesis fairly to ensure you are not dismissing a genuine threat.

**Sample Prompts (EN / VI):**
- *"Use `res-steelman-argument-analyzer` to execute Steelmanning Opposing Arguments to Stress-Test Strategy for my current project."*
- *"Áp dụng skill `res-steelman-argument-analyzer` (Phản biện Steelman dựng phiên bản mạnh nhất của quan điểm đối lập) cho dự án hiện tại và xuất checklist nghiệm thu."*
- *"Generate the required input template and verification checklist for Steelmanning Opposing Arguments to Stress-Test Strategy."*

## 3. Core Principles & Standards / Nguyên tắc & Tiêu chuẩn

- Principle of Charity: Interpret the opposing position in its strongest, most coherent form using its best evidence and assumptions.
- Ideological Turing Test: State the opponent's case so accurately and persuasively that an advocate of that view would endorse your summary.
- Steelman Before Rebuttal: Never critique or dismiss an argument until its strongest version has been articulated and validated.

## 4. Required Inputs / Dữ liệu đầu vào

| Input Field | Requirement & Format |
| :--- | :--- |
| **Your Thesis or Proposal** | The core strategy, claim, or decision you want to stress-test. |
| **Opposing View or Objection** | The rival perspective, critic's claim, or alternative strategy (even if initially poorly stated). |
| **Shared Goals or Criteria** | What both sides ultimately care about (e.g., long-term survival, customer trust, capital efficiency). |
| **Available Evidence** | Data, historical precedents, or market signals relevant to the debate. |

**Sample JSON Payload (`input.json`):**
```json
{
  "Your Thesis or Proposal": "<The core strategy, claim, or decision you want t>",
  "Opposing View or Objection": "<The rival perspective, critic's claim, or altern>",
  "Shared Goals or Criteria": "<What both sides ultimately care about (e.g., lon>",
  "Available Evidence": "<Data, historical precedents, or market signals r>"
}
```

## 5. Step-by-Step Workflow / Quy trình thực hiện từng bước

### Step 1: Strip Strawmen and Weak Phrasing
  - Separate the opponent's core claim from emotional rhetoric, poor examples, or weak phrasing.
  - Identify the legitimate underlying concern, constraint, or value driving their objection.

### Step 2: Construct the Steelman Case
  - Rebuild the opposing argument using the strongest empirical evidence, clearest logic, and most plausible assumptions.
  - Identify the exact conditions under which the opposing view would be completely right.

### Step 3: Run the Ideological Turing Test Check
  - Verify that the steelman contains zero caricature, condescension, or hidden strawman premises.
  - Pinpoint the exact crux (factual, value, or risk-tolerance disagreement) where your thesis and the steelman diverge.

### Step 4: Stress-Test Your Thesis Against the Steelman
  - Evaluate where your original plan is genuinely vulnerable to the steelman's strongest points.
  - Distinguish points you can decisively refute from points you must accommodate or hedge.

### Step 5: Synthesize Upgraded Strategy and Rebuttal
  - Modify your proposal to close real vulnerabilities surfaced by the steelman.
  - Document a crisp, respectful response addressing the crux disagreement with evidence.

## 6. Rules, Formulas & Guardrails / Quy tắc & Định mức kiểm soát

- Turing Test Rule: If an intelligent proponent of the opposing view would say 'that is not what I mean', the steelman is incomplete.
- Crux Isolation Rule: Every debate analysis must identify the single biggest empirical or assumption crux that would change your mind.
- Upgrade Mandate: A steelman exercise should result in at least one concrete improvement, hedge, or boundary condition added to your original plan.

## 7. Common Pitfalls & Verification Checklist / Lỗi thường gặp & Checklist nghiệm thu

### Common Pitfalls to Avoid
- [!] Attacking the weakest or loudest version of an opponent's argument (strawmanning).
- [!] Using steelmanning merely as a rhetorical warm-up without actually updating your own plan.
- [!] Conflating factual disagreements (testable with data) with value disagreements (trade-offs between priorities).

### Verification Checklist
- [ ] Charitable, persuasive steelman reconstruction of the opposing view.
- [ ] Identified crux disagreement(s) separating the two positions.
- [ ] Vulnerability audit showing which parts of your thesis were strengthened or revised.
- [ ] Decision-ready synthesis and evidence-backed response.

## 8. Installation & Repository Layout / Hướng dẫn Cài đặt & Cấu trúc Kho

### Quick Install / Cài đặt nhanh
```bash
git clone https://github.com/vbc-official/res-steelman-argument-analyzer.git
```

- **Antigravity Plugin:** Copy this repository into `%USERPROFILE%\.gemini\config\plugins\res-steelman-argument-analyzer` (Windows) or `~/.gemini/config/plugins/res-steelman-argument-analyzer` (macOS/Linux).
- **Standalone Skill (Antigravity / Claude Code / Codex / Cursor / Gemini CLI):** Copy `skills/res-steelman-argument-analyzer/` into `.agents/skills/res-steelman-argument-analyzer` or `.claude/skills/res-steelman-argument-analyzer`.

### Repository Layout / Cấu trúc tệp
```text
res-steelman-argument-analyzer/
├── SKILL.md                              # Bilingual EN/VI agent instruction specification
├── skills/res-steelman-argument-analyzer/SKILL.md         # Plugin-compatible skill path
├── plugin.json                           # Antigravity plugin manifest
├── README.md                             # Bilingual EN/VI user & SEO guide
└── assets/icon.svg
```

## License / Giấy phép

MIT License - Copyright (c) 2026 Vietnam Enterprise Community Development Co., Ltd. (VBC).
