# Assignment 3 — Solution Guide & Grading Key

**ETI 3XX: Technology Project Management** · 100 points · Instructor / TA key

Numbers here are exact for the given network. Grade partial credit on **method and propagation consistency** — a student whose forward pass is right and whose backward pass is internally consistent but based on one wrong number should not lose points twice.

---

## Part A — Critical Path Analysis

### A2 — CPM table (Day 1 start, `EF = ES + Dur − 1`)

| ID | Dur | ES | EF | LS | LF | Total float |
|---|---:|---:|---:|---:|---:|---:|
| A | 15 | 1 | 15 | 1 | 15 | **0** |
| B | 25 | 16 | 40 | 21 | 45 | 5 |
| C | 20 | 16 | 35 | 16 | 35 | **0** |
| D | 18 | 16 | 33 | 28 | 45 | 12 |
| E | 22 | 16 | 37 | 39 | 60 | 23 |
| F | 10 | 36 | 45 | 36 | 45 | **0** |
| G | 30 | 16 | 45 | 43 | 72 | 27 |
| H | 15 | 46 | 60 | 46 | 60 | **0** |
| I | 12 | 61 | 72 | 61 | 72 | **0** |
| J | 8 | 73 | 80 | 73 | 80 | **0** |

Key merge points: H's ES = max(EF B=40, EF D=33, EF F=45) + 1 = 46. I's ES = max(EF E=37, EF H=60) + 1 = 61. J's ES = max(EF G=45, EF I=72) + 1 = 73.

### A3 — Critical path and duration
**Critical path: A → C → F → H → I → J.** Length = 15 + 20 + 10 + 15 + 12 + 8 = **80 working days.**
(Note that B, the longest single activity at 25 days, is **not** on the critical path — a common student trap.)

### A4 — Near-critical path
**A → B → H → I → J**, length 75, **total float = 5 days** (this is B's float; the other activities on it are already critical). Monitor it because it has the smallest non-zero float and shares H‑I‑J with the critical path, so it has little room to absorb a slip. It becomes critical if **B (POS software configuration) runs more than 5 working days long**, or if any shared downstream activity slips while B is still in progress.

---

## Part B — Schedule Compression to 72 days

### Crash cost per day and cap

| ID | $/day | Max days | On critical path? |
|---|---:|---:|---|
| A | 5,000 | 3 | Yes |
| B | 4,000 | 5 | **No (float 5)** |
| C | 6,000 | 5 | Yes |
| H | 6,000 | 4 | Yes (also on B‑path) |
| I | 6,000 | 3 | Yes (also on B‑path) |
| J | 5,000 | 2 | Yes |
| F | — | 0 | Yes — **cannot crash** |

B is the cheapest per day but is **off the critical path**, so crashing it does not shorten the project (it would only widen B's float). Ignore it.

### B1 — Step-by-step least-cost crash (cheapest critical activity first, re-check CP each step)

| Step | Crash | $ this day | Running $ | CP length after | Near-critical (B‑path) length / float |
|---:|---|---:|---:|---:|---|
| 1 | A | 5,000 | 5,000 | 79 | 74 / 5 |
| 2 | A | 5,000 | 10,000 | 78 | 73 / 5 |
| 3 | A (max reached) | 5,000 | 15,000 | 77 | 72 / 5 |
| 4 | J | 5,000 | 20,000 | 76 | 71 / 5 |
| 5 | J (max reached) | 5,000 | 25,000 | 75 | 70 / 5 |
| 6 | C | 6,000 | 31,000 | 74 | 70 / 4 |
| 7 | C | 6,000 | 37,000 | 73 | 70 / 3 |
| 8 | C | 6,000 | **43,000** | **72 — target met** | 70 / 2 |

A and J are on **every** path (they shrink the near-critical path too). C is only on the critical path, so from step 6 the B‑path stops shrinking and its float falls toward 2. Crashing H or I instead of C at steps 6–8 costs the same ($6,000/day) and is equally acceptable.

### B2 — Minimum total crash cost
**$43,000.** Crash amounts: **A −3 days, J −2 days, C −3 days** (or A −3, J −2, and any 3 days split among C/H/I). This is the minimum: after the five $5,000 days (A×3, J×2) every remaining critical-path day costs $6,000, and 3 more are needed → 15,000 + 10,000 + 18,000 = 43,000. B's $4,000/day cannot substitute because B is not on the critical path.

### B3 — Recommendation (model)
"Compressing the POS workstream from 80 to 72 working days costs **$43,000** in crash spending (A, J, and C). After compression the plan is still driven by a single critical path (A‑C‑F‑H‑I‑J), which is good — the near-critical configuration path retains ~2 days of float — but **F, the payment-processor certification, is a fixed 10-day external step that now makes up ~14% of the critical path and cannot be crashed**. A single failed certification cycle would erase the buffer we just bought. To protect the compressed plan I recommend (a) requesting and locking the certification slot now and pre-submitting artifacts for an informal pre-check, and (b) holding a 3-day schedule reserve against the certification and configuration risks rather than compressing further."

---

## Part C — EVM Status Check (day 40, BAC = $1,150,000)

### C1 — Variances and indices
| Metric | Formula | Value | Plain language |
|---|---|---:|---|
| CV | EV − AC = 500,000 − 580,000 | **−$80,000** | Over cost — paid $80K more than the value earned |
| SV | EV − PV = 500,000 − 560,000 | **−$60,000** | Behind schedule — $60K of planned work not yet done |
| CPI | EV / AC = 500,000 / 580,000 | **0.86** | $0.86 of value per $1 spent |
| SPI | EV / PV = 500,000 / 560,000 | **0.89** | ~89% of the planned progress achieved |

### C2 — Forecasts
- **EAC (CPI continues)** = BAC / CPI = 1,150,000 / 0.8621 = **≈ $1,334,000**
- **VAC** = BAC − EAC = 1,150,000 − 1,334,000 = **≈ −$184,000** (projected overrun)
- **TCPI to hit BAC** = (BAC − EV) / (BAC − AC) = (1,150,000 − 500,000) / (1,150,000 − 580,000) = 650,000 / 570,000 = **1.14**

### C3 — Steering-committee narrative (model)
"At day 40 the POS workstream is **behind schedule (SPI 0.89) and over cost (CPI 0.86)**. If current cost performance holds, the workstream finishes near **$1.33M against a $1.15M baseline — about a 16% overrun**. Recovering to the original budget would require averaging a **1.14** cost-performance index on all remaining work while we are currently running 0.86, which is not credible without a change. This matters for the Part B decision: compressing the schedule adds **$43K** of crash cost on top of an already-negative trend, but the September 30 go-live is a hard constraint, so schedule risk dominates. **Recommendation:** proceed with the schedule compression, escalate now for roughly **$200K of management reserve**, bring a de-scope option (defer the P2 POS configuration items) to this committee, and formally **re-baseline cost after the pilot gate** once bandwidth-remediation exposure is known."

---

## Per-criterion grading guidance

- **A1 (10):** −2 per wrong/missing dependency. A network drawn as a timeline/Gantt caps at 5.
- **A2 (12):** −1 per wrong cell up to −6 if the error propagates consistently; −8+ if forward pass itself is wrong. Full credit requires float column.
- **A3 (5):** 3 for the path, 2 for "80." Naming B as critical (because it's the longest activity) → 0 on the path portion.
- **A4 (8):** 5 for correctly identifying A‑B‑H‑I‑J / float 5; 3 for a valid triggering condition ("B exceeds 5 days late"). Identifying D (float 12) or E (float 23) instead → 3 max.
- **B1 (18):** Full credit needs cheapest-first order, per-day cost, running total, **and** a visible CP re-check each step. −6 if the student never re-checks the CP. −6 if they crash B (off the critical path) or F (uncrashable). −3 for arithmetic slips with correct method.
- **B2 (7):** $43,000 and correct per-activity amounts. Answer consistent with a flawed B1 gets follow-through credit up to 4.
- **B3 (10):** needs (i) the cost figure, (ii) a *specific* risk — one critical path is fine, but F being an uncrashable external step on the critical path is the key insight — and (iii) a concrete protective action. 3–4 points each.
- **C1 (10):** 2 per metric + 2 for sound plain-language reading. Inverting CPI/SPI (AC/EV) → 0 on that metric.
- **C2 (10):** ~3 each. Using `AC + (BAC − EV)` for EAC is the *wrong* formula here (question specifies "CPI continues") → half credit on EAC only.
- **C3 (10):** must conclude BAC is **not** credible (cite 1.14 vs 0.86) and must connect the cost pressure to the crash decision. A narrative that only restates the numbers → 4 max.
- **Professionalism (−10 max):** no work shown (answers only) already capped at half per the assignment header; further deduct for disorganization or missing AI-use note.

### Score bands
- **90–100:** CPM fully correct; crash sequence cheapest-first with CP re-checks and $43,000; EVM all correct; C3 synthesizes cost + schedule.
- **75–89:** one of {backward pass, crash order, EAC formula choice, C3 synthesis} is weak.
- **60–74:** crashes an ineligible activity, or no CP re-check, or EVM has 3+ errors.
- **< 60:** critical path wrong and crash analysis not recoverable.
