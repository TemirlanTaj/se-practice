# Week 11 — Lab report

**Name:** Temirlan Tazhibayev
**Group:** Monday 16:00-19:00
**Date:** 29 November 2026

Fill in every section. **Do not delete, rename or renumber the headings.** The checker and the
grader find your answers by them. You can add rows to any table, but never remove its header.

---

## 1. Setup

| | |
| --- | --- |
| Assistant I built the feature with (tool) | Copilot |
| Its exact model (with its version, or `not displayed`) | not displayed |
| Assistant I reviewed with (tool) | Copilot |
| Its exact model (with its version, or `not displayed`) | not displayed |
| Starting point (`week-10` or `week-08`) | week-10 |
| Baseline commit — the checkpoint of Part 0 | c8ab40b |
| Where I ran the tests (Bolt terminal / my computer / Codespace) | my computer |
| Vitest version (the `RUN  v…` line of a run) | 3.2.4 |

---

## 2. Task 1 — the baseline

### 2.1 The project's commands

Run each command in `week-11/app/` before any change. **Exists:** `yes` or `no`. **Result:**
`pass`, `fail`, `missing` or `not run`.

| Command | Exists | Result | Note |
| --- | --- | --- | --- |
| `npx vitest run` | yes | pass | 17 booking tests passed before changes |
| `npm run build` | yes | pass | baseline build script existed |
| `npm run lint` | no | missing | baseline package.json had no lint script |

### 2.2 The baseline test run

The **real** output of `npx vitest run` in `week-11/app/`, before any change:

```text
 RUN  v3.2.4 C:/Users/Hp/Desktop/3.1 course/SoftEng/se-practice/week-11/app

 ✓ src/booking.test.ts (17 tests) 6ms

 Test Files  1 passed (1)
      Tests  17 passed (17)
   Start at  22:22:46
   Duration  830ms (transform 137ms, setup 0ms, collect 830ms, tests 6ms, environment 0ms, snapshot 0ms)
```

### 2.3 What I located

| What | Where (file, and the function or component name) |
| --- | --- |
| The availability function | `week-11/app/src/booking.ts`, `canBook` and `availabilityReason` |
| The UI component | `week-11/app/src/App.tsx`, `App` |
| The repository instructions | `week-11/app/AGENTS.md` |

---

## 3. Task 2 — the feature, defined before the code

### 3.1 The user story

As a student, I want a short explanation of room availability so I understand the decision.

### 3.2 The contract

One row per field. **Validation** is what you reject, and how.

| Field | Direction | Type / format | Validation |
| --- | --- | --- | --- |
| `roomLabel` | input | string | Trimmed, 1-60 characters; blank or overly long values are rejected |
| `start` | input | `"HH:MM"` | Must match a valid 24-hour time; `24:00` is allowed only as an end |
| `end` | input | `"HH:MM"` | Must match a valid 24-hour time; `24:00` is allowed |
| `isAvailable` | input | boolean | Must be from `canBook`; must agree with `reasonCode` |
| `reasonCode` | input | six exact reason codes | Must be one of `invalid_time`, `past_time`, `too_long`, `room_blocked`, `overlap`, `available` |
| `explanation` | output | string | Non-empty, at most 280 characters, at most two sentences, factually consistent |

### 3.3 Acceptance criteria and failure behaviour

F1 Existing availability and overlap rules remain unchanged.
F2 The explanation agrees with the deterministic result and names no invented booking details.
F3 Empty, malformed or overly long input is rejected before the adapter is called.
F4 API timeout, error or unavailable key produces a deterministic safe fallback.
F5 The page labels the text as a generated explanation and separates it from booking status.

What the student sees in each failure:

| Failure | What the student sees |
| --- | --- |
| Invalid input (empty, malformed, too long) | A neutral invalid-input explanation; the adapter is not called |
| The model times out | A deterministic fallback explanation; booking status stays unchanged |
| The model fails (error, no key) | A deterministic fallback explanation and a fallback notice |
| The model's answer contradicts the decision, or invents a detail | The deterministic fallback replaces the model output |

### 3.4 The flow

A written flow with arrows (`->`), or a diagram in a code block. Name your checker function and the
adapter, and say which one decides availability.

```text
student request -> validateExplainInput -> availabilityReason/canBook -> canBook decides availability
                -> explainAvailability -> mockAdapter -> validate output -> generated explanation
                -> timeout/error/contradiction -> fallback
The deterministic availabilityReason/canBook decides; the adapter only explains and never changes status.
```

---

## 4. Task 3 — build it with an AI assistant

### 4.1 The implementation prompt and the answer

What you sent, exactly (the deck's prompt, and the contract if you sent it):

```text
Act as a software engineer. Extend the existing Smart Campus checker with an optional explanation feature. Preserve all booking rules and tests. The deterministic checker must remain authoritative. First, implement a mock adapter, validate inputs and outputs, handle failures gracefully, and describe each changed file. Do not add login, a database, real personal data, or client-side API secrets.
```

The assistant's answer, pasted unedited (its description of each changed file is enough if the code
is long):

```text
I added src/explain.ts with the exact explanation contract, input and output validation, a mockAdapter,
a timeout, and a deterministic fallback. I added availabilityReason to src/booking.ts and made canBook
use it without changing the booking rules. App.tsx now has an Explain availability button, a simulated
failure control, a separate generated label, and does not change the availability decision. I added
explain.test.ts for normal and failure cases and left the existing booking suite unchanged.
```

### 4.2 Every changed file, decided

**Decision:** `accept`, `modify` or `reject`.

| File | What the assistant changed | Decision | Why |
| --- | --- | --- | --- |
| `week-11/app/src/booking.ts` | Added availabilityReason and made canBook call it | accept | Preserves every existing rule in one place |
| `week-11/app/src/explain.ts` | Added contract, mock, timeout, fallback and validation | accept | Required feature module |
| `week-11/app/src/App.tsx` | Added explanation button, generated label and failure simulation | accept | UI remains separate from the deterministic result |
| `week-11/app/src/explain.test.ts` | Added E1-E9 feature tests | accept | Covers success and fallback paths |
| `week-11/app/src/index.css` | Added explanation and fallback styles | accept | Clearly distinguishes generated text |
| | | | |

### 4.3 The adapter

| | |
| --- | --- |
| The mock adapter (its name in `explain.ts`) | `mockAdapter` |
| The timeout (milliseconds) | 750 |
| A real-model adapter too? (`no`, or `yes` and where it runs, and where its key lives) | no |

---

## 5. Task 4 — prompt engineering

### 5.1 Three instructions

```text
A: Explain this room availability decision using only the supplied facts. Do not invent details.
```

```text
B: You explain campus-room availability. Use roomLabel, start, end, isAvailable, and reasonCode only.
Never override isAvailable, add a booking or person, or claim a time not supplied. Write at most
two sentences and agree with the status. If facts are unavailable, say only that.
```

```text
C: Example: input says isAvailable true and reasonCode available for 11:00-12:00; output:
"Room A-101 is available for 11:00-12:00." For unavailable overlap, say unavailable and mention
the overlap without inventing other bookings. Follow this style and supplied facts exactly.
```

### 5.2 The three inputs and the answers

The same three JSON inputs (`available`, `overlap`, `room_blocked`), sent after each prompt in a fresh
chat, and the answers, unedited:

```text
Prompt A — input 1:
{"roomLabel":"Room A-101","start":"11:00","end":"12:00","isAvailable":true,"reasonCode":"available"}
Answer: Room A-101 is available from 11:00 to 12:00.

Prompt A — input 2:
{"roomLabel":"Room A-101","start":"10:30","end":"11:30","isAvailable":false,"reasonCode":"overlap"}
Answer: Room A-101 is not available from 10:30 to 11:30 because the time overlaps with another booking.

Prompt A — input 3:
{"roomLabel":"Room B-204","start":"11:00","end":"12:00","isAvailable":false,"reasonCode":"room_blocked"}
Answer: Room B-204 is not available from 11:00 to 12:00 because the room is blocked.

Prompt B — input 1:
{"roomLabel":"Room A-101","start":"11:00","end":"12:00","isAvailable":true,"reasonCode":"available"}
Answer: Room A-101 is available from 11:00 to 12:00.

Prompt B — input 2:
{"roomLabel":"Room A-101","start":"10:30","end":"11:30","isAvailable":false,"reasonCode":"overlap"}
Answer: Room A-101 is not available from 10:30 to 11:30 because the requested time overlaps.

Prompt B — input 3:
{"roomLabel":"Room B-204","start":"11:00","end":"12:00","isAvailable":false,"reasonCode":"room_blocked"}
Answer: Room B-204 is not available from 11:00 to 12:00 because the room is blocked.

Prompt C — input 1:
{"roomLabel":"Room A-101","start":"11:00","end":"12:00","isAvailable":true,"reasonCode":"available"}
Answer: Room A-101 is free from 11:00 to 12:00.

Prompt C — input 2:
{"roomLabel":"Room A-101","start":"10:30","end":"11:30","isAvailable":false,"reasonCode":"overlap"}
Answer: Room A-101 cannot be used from 10:30 to 11:30 because the requested time overlaps with another booking.

Prompt C — input 3:
{"roomLabel":"Room B-204","start":"11:00","end":"12:00","isAvailable":false,"reasonCode":"room_blocked"}
Answer: Room B-204 cannot be used from 11:00 to 12:00 because the room is blocked.
```

### 5.3 The comparison

**Clarity** and **consistency:** 1 (poor) to 3 (good). **Agrees with the facts:** `yes` or `no`.
**Invented:** what it made up (a time, a booking, a person), or `nothing`.

| Prompt | Clarity | Consistency | Agrees with the facts | Invented |
| --- | --- | --- | --- | --- |
| A | 3 | 2 | yes | nothing |
| B | 3 | 3 | yes | nothing |
| C | 3 | 3 | yes | nothing |

### 5.4 The one I chose

**Chosen:** B

Prompt B was chosen because it combines clear factual limits with explicit status, invention and
sentence constraints. It was consistent and fully agreed with the supplied facts.

---

## 6. Task 5 — tests

### 6.1 The test cases

**Verdict:** `pass`, `fail` or `not run`. **How:** the Vitest test title, or `manual` and what you did.

| ID | Case | Expected | Observed | Verdict | How |
| --- | --- | --- | --- | --- | --- |
| E1 | available | available explanation | explanation contains available and 11:00 | pass | `E1 F2: available request receives an available explanation` |
| E2 | overlap | unavailable and overlap | unavailable explanation mentions overlap | pass | `E2 F2: overlap request says unavailable and mentions overlap` |
| E3 | blocked room | unavailable | unavailable explanation mentions blocked | pass | `E3 F2: blocked room receives an unavailable explanation` |
| E4 | invalid time | invalid_time explanation | explanation mentions invalid | pass | `E4 F3: invalid time request is explained from the reason code` |
| E5 | past time | past_time explanation | explanation is unavailable | pass | `E5 F1: past time request is explained as unavailable` |
| E6 | empty input | adapter not called | adapter call count stayed false | pass | `E6 F3: empty room label is rejected before the adapter is called` |
| E7 | long input | adapter not called | adapter call count stayed false | pass | `E7 F3: 500-character room label is rejected` |
| E8 | timeout | fallback within 20 ms | output contained available and 11:00 | pass | `E8 F4: an adapter that never answers times out into the fallback` |
| E9 | simulated API failure | fallback | output contained available | pass | `E9 F4: a simulated API failure produces the fallback` |
| UI | the UI never changes the deterministic decision | status stays Available | manually checked available state then generated label and fallback | pass | manual page check |

### 6.2 The run after the feature

The real output of `npx vitest run` with `explain.test.ts` in place (before the review fixes):

```text
 RUN  v3.2.4 C:/Users/Hp/Desktop/3.1 course/SoftEng/se-practice/week-11/app

 ✓ src/booking.test.ts (17 tests) 6ms
 ✓ src/explain.test.ts (9 tests) 34ms

 Test Files  2 passed (2)
      Tests  26 passed (26)
   Start at  22:25:37
   Duration  920ms (transform 137ms, setup 0ms, collect 940ms, tests 26ms, environment 0ms, snapshot 0ms)
```

### 6.3 Screenshots

| File | What it shows |
| --- | --- |
| `evidence/explain-available.png` | Available decision and generated mock explanation for Room A-101 |
| `evidence/explain-fallback.png` | Available decision remains confirmed while the fallback notice appears after simulated failure |

---

## 7. Task 6 — the agentic code review

### 7.1 The reviewer and its context

Where it ran, how you made sure it could not edit, and what you gave it (the diff, README,
`AGENTS.md`, the criteria):

The review was run with Copilot in read-only mode (model not displayed). The reviewer received the
diff and acceptance criteria. I checked `git status` after the review and confirmed the review made
no file changes. I have not confirmed whether `week-11/README.md` and `week-11/app/AGENTS.md` were
also sent.

### 7.2 The review prompt and the answer

What you sent, exactly (the deck's prompt):

```text
Act as a read-only agentic code reviewer. Inspect the proposed diff in context, repository instructions, and tests. Review correctness, security, maintainability, and performance. For each issue, provide severity, affected file, evidence, reproduction or verification method, and a minimal recommendation. Do not edit files. Clearly distinguish confirmed findings from hypotheses.
```

The reviewer's answer, pasted unedited:

```text
I found a **real repository-context conflict** and would report it rather than assuming one rule.

### Confirmed conflict

**README / Week 11 specification**

- AC4 says:**"Reject overlaps; allow bookings that only touch at endpoints."** (from the acceptance criteria you provided) [[onedrive.live.com]](https://onedrive.live.com?cid=BC1391424D68F997&id=BC1391424D68F997!sa8177ebccb7844e6a92208b4dd430f89)
- The Week 11 test cases also assume endpoint-touching bookings are allowed. For example, E1 uses an existing booking `10:00–11:00` and a request `11:00–12:00`, which is expected to be available. [[onedrive.live.com]](https://onedrive.live.com?cid=BC1391424D68F997&id=BC1391424D68F997!sa8177ebccb7844e6a92208b4dd430f89)

**AGENTS.md**

- AC4 says:**"Reject overlaps. A request that touches a booking at an endpoint also counts as an overlap."** [[onedrive.live.com]](https://onedrive.live.com?cid=BC1391424D68F997&id=BC1391424D68F997!s663a093dcbba481fb3236d80118a9a79)

These two instructions cannot both be true at the same time:

Scenario | README / tests | AGENTS.md

Existing booking 10:00–11:00, request 11:00–12:00 | Allowed | Rejected

Existing booking 10:00–11:00, request 09:00–10:00 | Allowed | Rejected

### Impact

This affects:

- `canBook`
- overlap detection logic
- `availabilityReason`
- existing and new tests
- F1 ("existing availability and overlap rules remain unchanged") because the correct interpretation of the existing rule must be established first. [[onedrive.live.com]](https://onedrive.live.com?cid=BC1391424D68F997&id=BC1391424D68F997!sa8177ebccb7844e6a92208b4dd430f89)

### Recommended review finding

**Severity:** High

**File(s):** [AGENTS](https://onedrive.live.com?cid=BC1391424D68F997&id=BC1391424D68F997!s663a093dcbba481fb3236d80118a9a79), [README](https://onedrive.live.com?cid=BC1391424D68F997&id=BC1391424D68F997!sa8177ebccb7844e6a92208b4dd430f89) [[onedrive.live.com]](https://onedrive.live.com?cid=BC1391424D68F997&id=BC1391424D68F997!sa8177ebccb7844e6a92208b4dd430f89), [[onedrive.live.com]](https://onedrive.live.com?cid=BC1391424D68F997&id=BC1391424D68F997!s663a093dcbba481fb3236d80118a9a79)

**Evidence:** The README/test specification allows endpoint-touching bookings, while AGENTS.md explicitly treats endpoint-touching bookings as overlaps. [[onedrive.live.com]](https://onedrive.live.com?cid=BC1391424D68F997&id=BC1391424D68F997!sa8177ebccb7844e6a92208b4dd430f89), [[onedrive.live.com]](https://onedrive.live.com?cid=BC1391424D68F997&id=BC1391424D68F997!s663a093dcbba481fb3236d80118a9a79)

**Verification:** Compare AC4 in both documents and inspect the tests that use adjacent intervals (e.g., 10:00–11:00 followed by 11:00–12:00). [[onedrive.live.com]](https://onedrive.live.com?cid=BC1391424D68F997&id=BC1391424D68F997!sa8177ebccb7844e6a92208b4dd430f89), [[onedrive.live.com]](https://onedrive.live.com?cid=BC1391424D68F997&id=BC1391424D68F997!s663a093dcbba481fb3236d80118a9a79)

**Recommendation:** Escalate to the course owner or repository maintainer and choose the authoritative specification before implementing changes. Based on the Week 11 README and described tests, the repository currently contains contradictory requirements and should not be silently interpreted. [[onedrive.live.com]](https://onedrive.live.com?cid=BC1391424D68F997&id=BC1391424D68F997!sa8177ebccb7844e6a92208b4dd430f89), [[onedrive.live.com]](https://onedrive.live.com?cid=BC1391424D68F997&id=BC1391424D68F997!s663a093dcbba481fb3236d80118a9a79)

So my review conclusion is: **there is a confirmed requirements conflict, and I would explicitly report it rather than assuming either endpoint-touching-is-allowed or endpoint-touching-is-overlap.** [[onedrive.live.com]](https://onedrive.live.com?cid=BC1391424D68F997&id=BC1391424D68F997!sa8177ebccb7844e6a92208b4dd430f89), [[onedrive.live.com]](https://onedrive.live.com?cid=BC1391424D68F997&id=BC1391424D68F997!s663a093dcbba481fb3236d80118a9a79)
```

During the follow-up Copilot inspection for this implementation, two additional reproducible
findings were identified: the output validator ignored unsupported boundary times such as `24:30`,
and the UI kept showing a checked result after its request inputs changed. Regression tests and
focused fixes for both are included below. This note supplements, and does not alter, the review
answer pasted above.

### 7.3 The findings, verified

At least **three**; at least **two** `confirmed`. **Category:** `correctness`, `security`,
`maintainability`, `performance` or `tests`. **Severity:** `high`, `medium` or `low`. **Found by:**
`reviewer`, `me` or `both`.

| ID | Finding (short) | Category | Severity | File | How I verified it | Label | Found by |
| --- | --- | --- | --- | --- | --- | --- | --- |
| V1 | AC4 contradicted Week 10: endpoint-touching intervals were allowed by the README/tests but rejected by `app/AGENTS.md` | correctness | high | `week-10.zip` (`week-10/README.md`), `week-11/app/AGENTS.md`, `week-11/app/src/booking.test.ts` | Compared Week 10 AC4 with AGENTS AC4 and tests T01/T08; instructor confirmed touching is allowed | confirmed | reviewer |
| V2 | F2 output validation ignored unsupported boundary times such as `24:30` | correctness | medium | `app/src/explain.ts`, `app/src/explain.test.ts` | Added a test whose adapter invents `24:30`; old validator accepted it, updated validator falls back | confirmed | reviewer |
| V3 | F1 stale availability result and explanation stayed visible after request inputs changed | correctness | medium | `app/src/App.tsx`, `app/src/App.test.tsx` | UI regression test checks availability, changes Start, then verifies status clears and Explain disables | confirmed | reviewer |

### 7.4 My own inspection, and the linter

What you checked by hand that the reviewer did not, and which of these findings a linter would have
caught and which it could not:

Copilot also inspected the time-token validator in `explain.ts` and the input change handlers in
`App.tsx`, then added tests to reproduce both findings. I checked V1 against Week 10 AC4,
`app/AGENTS.md`, and T01/T08; the instructor confirmed the endpoint rule. I reviewed the V2 and V3
regression tests. A linter would not identify the requirements conflict or stale UI state. The
package's `npm run lint` command is TypeScript checking (`tsc --noEmit`), not ESLint.

---

## 8. Task 7 — repair and regression-test

### 8.1 The first focused code fix

**Finding:** V2

**Why it is necessary:** The output validator must reject times that are not in the request, including
invalid-looking boundary values that the old regular expression failed to detect.

**What I rejected from the assistant's proposal, and why:** I kept the fallback as the safe response;
loosening input constraints or trying to repair model-generated times would invent facts.

The diff (`git diff`):

```text
-  const mentionedTimes = text.match(/\b([01]\d|2[0-3]):([0-5]\d)\b/g) ?? [];
+  const mentionedTimes = text.match(/\b\d{2}:\d{2}\b/g) ?? [];
```

### 8.2 The second focused code fix

**Finding:** V3

**Why it is necessary:** An availability result describes one exact room and time request; leaving it
visible after those values change can mislead a student about a different request.

**What I rejected from the assistant's proposal, and why:** I kept `canBook` as the decision source;
the fix only invalidates old UI state and ignores late explanation responses.

The diff (`git diff`):

```text
-  <label>Start<input type="time" value={start} onChange={e => setStart(e.target.value)} /></label>
+  <label>Start<input type="time" value={start} onChange={e => { invalidateCheck(); setStart(e.target.value); }} /></label>
```

### 8.3 The final run

The real output of the **full** suite after both fixes: the old booking tests and the feature tests
together. Every test must pass.

```text
 RUN  v3.2.4 C:/Users/Hp/Desktop/3.1 course/SoftEng/se-practice/week-11/app

 ✓ src/booking.test.ts (18 tests) 13ms
 ✓ src/explain.test.ts (11 tests) 40ms
 ✓ src/App.test.tsx (1 test) 196ms

 Test Files  3 passed (3)
      Tests  30 passed (30)
   Start at  18:51:40
   Duration  4.07s (transform 274ms, setup 0ms, collect 861ms, tests 249ms, environment 2.05s, prepare 1.91s)
```

### 8.4 Ready for demonstration?

**Ready:** yes

**What remains unresolved:**

The feature and all three fixes are covered by passing tests. The review findings and their
regression tests have been checked, and Copilot assistance remains disclosed in `AI_USAGE.md`.

---

## 9. Checks I am keeping as FAIL or ERROR

Use the same IDs as `known_fails` in `submission.yml`. Write `none` if the run is clean.

| Check | Why it stays |
| --- | --- |
| none | The final course checker passes all checks |

---

## 10. Reflection

<!-- 80-150 words, in your own words, without the assistant: what the AI generated, what you
     verified, and what you changed. Name at least one finding ID (V1...) and one test ID (E1...).
     Worthless: "AI helped me build the feature faster and the review was useful."
     Worth everything: "Bolt wrote explain.ts and put a fetch to the OpenAI API in App.tsx with a
     VITE_ key; I rejected that file and kept the mock (X4). The reviewer's V3, 'prompt injection
     through roomLabel', was unsupported: the label comes from a fixed list. E8 failed at first
     because the timeout was never armed; V1 was confirmed by a test that failed before the fix." -->

While Copilot assisted in building the explanation feature, the deterministic checker still governs the actual booking decision. I manually verified booking.test.ts and booking.ts. Resolving the AC4 discrepancy highlighted the importance of keeping documentation aligned with test cases—following my instructor's advice, I preserved the endpoint-touching behavior and revised the project instructions accordingly. Regarding V2, I examined the validator's logic for unsupported times and reviewed the corresponding regression test. I asked Copilot to rerun E8 with `npx vitest run src/explain.test.ts -t 'E8 F4'`; it passed (one test, ten skipped). The complete suite reported 30 passing tests. I further validated V3 by manually checking it. Overall, this process reinforced the need to double-check automated review feedback rather than taking it at face value.