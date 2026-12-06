# Week 12 — Lab report

**Name:**
**Group:**
**Date:**

Fill in every section. **Do not delete, rename or renumber the headings.** The checker and the
grader find your answers by them. You can add rows to any table, but never remove its header.

---

## 1. Setup

| | |
| --- | --- |
| Starting point (`week-11`, `week-10`, `week-08` or `new`) | week-11 |
| Baseline commit — Part 1, step 5 | `51a8efd` |
| Code-based stack (language, framework, test runner) | TypeScript, React 18, Vite 5, Vitest 3.2.4 |
| Low-code builder | Not selected yet; account setup and configuration remain for the student. |
| Assistant (tool) | Copilot SDK in VS Code |
| Its exact model (with its version, or `not displayed`) | not displayed |
| Where the code build ran (Bolt.new / my computer / Codespace) | my computer |

---

## 2. Task 1 — the baseline

### 2.1 The frozen version

| | |
| --- | --- |
| Current version (commit hash) | `51a8efd` |
| The availability function (file and name) | `canBook` in `app/src/booking.ts` |
| The booking data the page holds now | Room A-101 has B1 10:00–11:00; Room B-204 has no bookings. There is no B2. The page has a current-time input defaulting to 09:00, separate start/end inputs, and a room selector. |
| The behaviour I expect, in one sentence | A future, unblocked request is available only if its interval does not overlap an existing booking and lasts no more than 120 minutes. |

### 2.2 The existing checks

The command you ran and its **real** output, before any change. A project with no checks yet: write
`none:` and why, in the block.

```text
$ npm --prefix week-12/app run test:unit

> smart-campus-availability@0.0.0 test:unit
> vitest run

 RUN  v3.2.4 C:/Users/Hp/Desktop/3.1 course/SoftEng/se-practice/week-12/app

 ✓ src/booking.test.ts (18 tests) 13ms
 ✓ src/explain.test.ts (11 tests) 42ms
 ✓ src/App.test.tsx (1 test) 218ms

 Test Files  3 passed (3)
      Tests  30 passed (30)
   Start at  19:36:37
   Duration  8.94s (transform 354ms, setup 0ms, collect 1.57s, tests 273ms, environment 5.90s, prepare 2.58s)

$ npm --prefix week-12/app run build

> smart-campus-availability@0.0.0 build
> tsc && vite build

vite v5.4.21 building for production...
transforming...
✓ 33 modules transformed.
rendering chunks...
computing gzip size...
dist/index.html                   0.42 kB │ gzip:  0.28 kB
dist/assets/index-Cwv45xw6.css    0.97 kB │ gzip:  0.49 kB
dist/assets/index-BzaGJEge.js   148.36 kB │ gzip: 47.91 kB
✓ built in 1.11s
```

### 2.3 The baseline screenshot

`evidence/baseline.png` is a real local-browser capture from before changes. It shows the Week 11
page with the A-101/B-204 room selector, separate start and end controls, the 09:00 current-time
input, and only the existing 10:00–11:00 booking. No Week 12 code had been applied.

---

## 3. Task 2 — the common contract, before any build

### 3.1 The user story

As a student, I want to check a start time and duration for fictional Room A-101, so that I can
see an availability decision and its reason without changing the existing bookings.

### 3.2 SC1–SC6, for both builds

How each build will **show** the criterion: the field, the message, the rule.

| ID | Criterion (the deck's) | Code-based build | Low-code build |
| --- | --- | --- | --- |
| SC1 | Start time must be in the future. | `start` and `now` time inputs; reject `start <= now` with `past_time`. | Planned equivalent time controls and the same `past_time` rule; builder not selected yet. |
| SC2 | Duration must be greater than zero and at most 120 minutes. | Whole-minute `durationMinutes` input; reject non-whole/<=0 as `invalid_time`, >120 as `too_long`. | Planned equivalent duration input and same validation/reason codes; builder not selected yet. |
| SC3 | Overlapping bookings are unavailable. | Compare the requested interval against read-only B1 and B2 using strict overlap; show `overlap`. | Planned same fixed bookings and strict-overlap expression; builder not selected yet. |
| SC4 | Blocked room is unavailable. | `roomBlocked` checkbox, default no; show `room_blocked` when checked. | Planned yes/no control, default no, and same `room_blocked` outcome; builder not selected yet. |
| SC5 | Display a clear decision without changing existing bookings. | Render `isAvailable`, `reasonCode`, `message`, and the fixed bookings; never write to bookings. | Planned result fields and read-only bookings; verify no mutation in the selected builder. |
| SC6 | Invalid input receives understandable feedback. | Display the rule's clear message beside the decision; malformed time/duration is `invalid_time`. | Planned matching validation messages and reason codes; verify builder behavior after selection. |

### 3.3 Inputs and outputs

| Field | Type and allowed values | Code-based control or value | Low-code control or value |
| --- | --- | --- | --- |
| `start` | input; 24-hour `HH:MM` | HTML time input | Planned time input; builder not selected |
| `durationMinutes` | input; whole minutes | Numeric input, step 1; retain raw text to reject decimals | Planned numeric input, whole minutes; builder not selected |
| `roomBlocked` | input; yes / no | Checkbox, default no | Planned toggle/select, default no; builder not selected |
| `now` | input; 24-hour `HH:MM`, default `09:00` | HTML time input | Planned time input, default `09:00`; builder not selected |
| `bookings` | input; fixed, unchanged list B1 `10:00–11:00`, B2 `14:00–15:00` | Read-only fixed data in availability module | Planned read-only fixed data; builder not selected |
| `isAvailable` | output; boolean | Result status (`Available` / `Unavailable`) | Planned boolean/result status; builder not selected |
| `reasonCode` | output; six contract codes | Visible reason-code field | Planned visible code field; builder not selected |
| `message` | output; clear sentence | Visible feedback message | Planned feedback text; builder not selected |

---

## 4. Task 3 — the code-based build

### 4.1 Three parts

| Part | File in `app/` (and function) | What it does |
| --- | --- | --- |
| Validation | `src/validation.ts` — `validateBookingInput` | Parses strict `HH:MM` values and whole-minute duration; returns `invalid_time` for malformed, non-positive, or after-24:00 requests. |
| Availability calculation | `src/booking.ts` — `evaluateAvailability` | Applies the six reason-code rules in the required order, using fixed read-only bookings. |
| UI display | `src/App.tsx` — `checkAvailability` and `App` | Collects inputs, calls validation and calculation, then displays `isAvailable`, `reasonCode`, `message`, and B1/B2. |

### 4.2 How to run it

```text
npm --prefix week-12/app ci
npm --prefix week-12/app run test:unit
npm --prefix week-12/app run build
```

### 4.3 The implementation prompt and the answer

Transparency: the exact deck prompt is reproduced below with `[environment]` replaced, but it was
not sent verbatim in this session. The implementation request came from the user's Russian
instruction and the attached handout.

```text
Act as a software engineering assistant. Implement the Smart Campus availability contract in my computer (React + TypeScript, Vite). Keep all six acceptance criteria unchanged. Use fictional data only. Separate deterministic booking rules from presentation. Explain limitations and provide tests. Do not invent successful test results.
```

Assistant response summary (not a verbatim transcript):

```text
Input parsing was separated into validation.ts. booking.ts evaluates the fixed rules in order and
returns a decision with a reason code and clear message. App.tsx presents start, duration, current
time, blocked status, the result, and read-only B1/B2. Focused tests cover T1-T8, validation edges,
rule order, and the visible UI. The Vitest suite and production build passed. No low-code results or
student review are claimed here.
```

### 4.4 Every changed file, decided

**Decision:** `accept`, `modify` or `reject`.

The decisions below are the assistant's provisional recommendations from the implementation and
test evidence; the student has not yet personally reviewed or accepted each changed file.

| File | What the assistant changed | Decision | Why |
| --- | --- | --- | --- |
| `app/src/App.tsx` | Replaced the Week 11 room/end/explanation controls with the fixed A-101 start + duration form and explicit result fields. | modify | The Week 12 contract requires the fixed room and a duration input; the student should review the UI change. |
| `app/src/booking.ts` | Added the ordered deterministic rules and decision output. | modify | Strict overlap boundaries and the specified reason-code priority are covered by tests. |
| `app/src/validation.ts` | Added strict time and whole-duration parsing. | accept | Invalid inputs map to `invalid_time`; the calculation remains separate. |
| `app/src/App.test.tsx` | Replaced the Week 11 explanation UI test with Week 12 result and input tests. | modify | Tests the rendered contract fields and invalidation after edits. |
| `app/src/booking.test.ts` | Replaced Week 11 booking tests with T1–T8 and priority/boundary checks. | modify | Exercises the Week 12 contract and verifies bookings are unchanged. |
| `app/src/validation.test.ts` | Added malformed, fractional, and after-24:00 input tests. | accept | Covers invalid-input boundaries that the form must reject. |
| `app/src/index.css` | Reworked layout and focus styles for desktop and narrow screens. | modify | The page uses a single-column mobile layout and visible keyboard focus. |

### 4.5 Desktop and narrow screens

`evidence/code-desktop.png` shows the 1440 px desktop page with the four inputs and both fixed
bookings. `evidence/code-narrow.png` captures the responsive single-column main page at a narrow
browser viewport; the fields and both bookings remain visible in the stacked layout.

---

## 5. Task 4 — the low-code build

### 5.1 The builder

| | |
| --- | --- |
| Builder | |
| Plan (must be a free one: say so) | |
| Built-in AI used (`no`, or `yes` and for what) | |
| Export (what is in `lowcode/`) | |

### 5.2 The configuration

| | |
| --- | --- |
| Start-time control | |
| Duration control | |
| Room-status control | |
| Current-time control | |
| Bookings data (where B1 and B2 live) | |
| Availability workflow (the rules, in order) | |
| Expressions or scripts (paste each one) | |

### 5.3 What the builder cannot implement

One row per requirement it could not meet, and what you did instead. If it met them all, one row:
`none`, and how you know.

| Requirement | What I did instead |
| --- | --- |
| | |

### 5.4 Incomplete, mocked or simulated

<!-- Name every part of the low-code build that is not real. "None" only if true. Write below this line -->

---

## 6. Task 5 — the identical tests

**Input** and **Expected** come from README §3.5, copied **before** either build. **Verdict:**
`PASS`, `FAIL`, `SIMULATED` or `NOT RUN`.

| ID | Input | Expected | Code-based observed | Code verdict | Low-code observed | Low-code verdict |
| --- | --- | --- | --- | --- | --- | --- |
| T1 | 11:30, 60 | Available · `available` | `true`; `available`; “Room A-101 is available for 11:30-12:30.” | PASS | Not run: the student's free builder/account is not selected or configured yet. | NOT RUN |
| T2 | 10:30, 60 | Unavailable · `overlap` | `false`; `overlap`; overlaps B1. | PASS | Not run: the student's free builder/account is not selected or configured yet. | NOT RUN |
| T3 | 11:30, 60, blocked=yes | Unavailable · `room_blocked` | `false`; `room_blocked`; room blocked message. | PASS | Not run: the student's free builder/account is not selected or configured yet. | NOT RUN |
| T4 | 11:30, 0 | validation error · `invalid_time` | `false`; `invalid_time`; duration validation message. | PASS | Not run: the student's free builder/account is not selected or configured yet. | NOT RUN |
| T5 | 11:30, 121 | validation error · `too_long` | `false`; `too_long`; maximum-duration message. | PASS | Not run: the student's free builder/account is not selected or configured yet. | NOT RUN |
| T6 | 08:00, 30 | validation error · `past_time` | `false`; `past_time`; choose a start later than now. | PASS | Not run: the student's free builder/account is not selected or configured yet. | NOT RUN |
| T7 | 13:00, 60 | Available · `available` | `true`; `available`; ends exactly at 14:00. | PASS | Not run: the student's free builder/account is not selected or configured yet. | NOT RUN |
| T8 | after T1–T7 | still exactly B1 and B2 · `unchanged` | B1 10:00-11:00 and B2 14:00-15:00 before and after T1–T7. | PASS | Not run: no low-code build exists yet, so its bookings cannot be checked. | NOT RUN |

---

## 7. Task 6 — the engineering effort

### 7.1 Minutes per phase

Whole minutes, timed as you went.

| Phase | Code-based | Low-code |
| --- | --- | --- |
| Setup | | |
| Implementation | | |
| Debugging | | |
| Testing | | |

### 7.2 Results

| | Code-based | Low-code |
| --- | --- | --- |
| Acceptance tests passed (`N/8`, as in §6) | | |
| Unresolved defects (a number) | | |

### 7.3 Review, export and version control

| | Code-based | Low-code |
| --- | --- | --- |
| How a change is reviewed | | |
| How it is exported | | |
| How it is version-controlled | | |

### 7.4 Measured or impression

**Kind:** `measured` or `impression`. At least one of each.

| Statement | Kind |
| --- | --- |
| | |
| | |

---

## 8. Task 7 — the security review

**Result:** `ok`, `issue` or `n/a` (with the reason in the evidence).

| Area | What I inspected or tried | Code-based | Low-code | Evidence |
| --- | --- | --- | --- | --- |
| Input validation and output handling | | | | |
| Permissions and public sharing | | | | |
| Secrets | | | | |
| Connector access | | | | |
| Dependency and platform updates (SCA) | | | | |
| Safe manual runtime checks (DAST) | | | | |

**Only my own builds and my own account were tested:** yes / no

---

## 9. Comparison and recommendation

### 9.1 The comparison matrix

Evidence, not opinions. *Functional tests* is `N/8`, as in §6. *Build and repair time* is
implementation + debugging from §7.1, in minutes.

| Criterion | Code-based | Low-code | Evidence |
| --- | --- | --- | --- |
| Functional tests | | | |
| Build and repair time | | | |
| Customization | | | |
| Security controls | | | |
| Versioning / portability | | | |
| Ongoing cost | | | |

### 9.2 The comparison prompt and the answer

What you sent, exactly (the deck's prompt, then what you attached or pasted):

```text
(paste here)
```

The answer, unedited:

```text
(paste here)
```

### 9.3 Its claims, checked

**Label:** `confirmed`, `plausible` or `unsupported`.

| Claim (from the answer) | What I checked | Label |
| --- | --- | --- |
| | | |
| | | |
| | | |

### 9.4 My recommendation

**Recommended:** code-based / low-code

<!-- At least 40 words, citing your own numbers from §6, §7 and §8. Write below this line -->

### 9.5 Checks I am keeping as FAIL or ERROR

Use the same IDs as `known_fails` in `submission.yml`. Write `none` if the run is clean.

| Check | Why it stays |
| --- | --- |
| A3 | No low-code builder has been selected, so there is no export or builder-specific no-export note yet. |
| E3 | No low-code build or genuine low-code screenshot exists yet. |
| L5 | The builder, free plan, configuration, limitations, and simulations cannot be recorded until the student's account is used. |
| L7 | Whole-minute setup, implementation, debugging, and testing times were not measured for both builds; they will not be estimated after the fact. |
| L8 | The required security checks on both builds have not been completed. |
| L9 | The comparison matrix needs low-code results, measured effort, and security evidence. |
| L10 | The comparison prompt has not been run with evidence, so there is no answer or checked-claims table. |
| L11 | A recommendation is deferred until both builds have measured results. |
| L12 | The 80–150 word reflection must be written by the student in their own words. |

---

## 10. Reflection

<!-- 80-150 words, in your own words, without the assistant: what the AI produced, what it got
     wrong, and what you verified yourself. Name at least one test case (T1...).
     Worthless: "Low-code was easier but code is more flexible. AI helped a lot."
     Worth everything: "The builder's AI wrote the overlap rule with <=, so T7 (13:00, 60 min) came
     back Unavailable; I fixed the expression to <. The comparison answer said the builder 'encrypts
     all data', which I marked unsupported: nothing on the free plan's settings page says so. Setup
     took 34 minutes against 6." -->

<!-- Write your reflection below this line -->
