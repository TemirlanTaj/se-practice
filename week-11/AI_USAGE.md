# AI Usage Disclosure — Week 11

Required by the course academic policy (Generative AI use level **D — AI-integrated**).
You are responsible for the accuracy, testing and integrity of everything you submit,
including anything an AI tool produced.

| Tool | Exact model / plan | Used for | Which files it touched |
| --- | --- | --- | --- |
| Copilot | not displayed | the feature: mock adapter, explain.ts, the button (Task 3) | `app/src/booking.ts`, `app/src/App.tsx`, `app/src/explain.ts`, `app/src/explain.test.ts`, `app/src/index.css` |
| Copilot | not displayed | the three prompts compared (Task 4) | none — a fresh chat per prompt |
| Copilot | not displayed | read-only agentic review (Task 6) | none — "Do not edit files" |
| Copilot | not displayed | AC4 clarification and Task 7 fixes V2/V3 | `app/AGENTS.md`, `app/src/App.tsx`, `app/src/App.test.tsx`, `app/src/explain.ts`, `app/src/explain.test.ts`, `app/package.json`, `app/package-lock.json` |

**Every file the assistant changed in Task 3 was reviewed by me before I accepted it (§4.2):** yes
<!-- Name anything you accepted without reading. -->

**No API key, token or provider call is anywhere in `app/src/`:** yes

**The review in Task 6 ran in a mode where the assistant could not edit, and `git status` showed no
change afterwards:** yes
<!-- If it edited anything, say what and how you undid it. -->

**I labelled every finding in §7.3 after verifying it myself:** yes — I checked V1 against Week 10
AC4, `app/AGENTS.md`, and T01/T08; I reviewed the regression tests for V2 and V3.

**I used another assistant as well (to explain an error, to draft text in lab-report.md, …):** no
<!-- If "yes": which one, the exact model, and for which section. -->

**Every terminal output in lab-report.md was pasted from a real run, unedited:** yes

**I can explain how explainAvailability handles a timeout and a contradicting answer, without the
assistant:** yes

**Anything I accepted from the AI without fully understanding it:**
Nothing. I reviewed the booking rule, validation, timeout and fallback behavior before accepting.

Signed: Temirlan Tazhibayev
Date: 29 November 2026
