---
version: 1
slug: "index-html"
primary_target: "index.html"
related_targets: []
---

# Mahitahi Outcomes Tool — Outcome Portfolio demo

## Scope

An Operate surface: a single functional app page demonstrating a wellbeing outcome portfolio with quarter-filtered dated evidence cards, search, and a recorded completion decision.

## Audience and job

A wellbeing coach and their client reviewing the client's portfolio together. The coach switches people, searches for evidence, chooses the financial quarter and priority outcome, curates activity and goal evidence in separate windows, and records why a priority outcome is complete. The client should be able to read the evidence and understand why each card appears.

## Constraints

- Visual language pinned by the brief to the Pietro Ariston coaching site: white paper, near-black ink, Instrument Sans, pill controls, hairline rules, restrained monochrome.
- Compact functional type scale: this is an app demo, not a landing page. Display title around 32px desktop, section heading around 21px, card title around 15px, body around 13px; functional labels at or above 11px.
- Static HTML/CSS/JS, no framework, no backend, synthetic demo data, session-only evidence, search and completion.
- The content is a wellbeing outcome portfolio, not fitness or sports performance.
- Header brand: "Mahitahi Outcomes Tool". Page title: "[First name]'s Outcome Portfolio". No "Synthetic demo" badge, no "Coach view · synthetic profiles" note, and no footer.
- Search field at the top right of the person row; filters the evidence cards and both add windows by activity/goal title and description.
- One filter panel ordered Financial quarter, then Priority outcome. The priority-outcome label is singular and has helper text describing the selected outcome.
- A "Complete" button beside the priority outcome opens a confirmation box explaining the lock rule and asking why the outcome is complete; the reason is required. Ticking is not used.
- Financial quarters: Q1 30 Jul–30 Sep 2026 (pinned); Q2 1 Oct–31 Dec 2026, Q3 1 Jan–31 Mar 2027, Q4 1 Apr–29 Jul 2027 (inferred and exposed in the info popover).
- Activities are included by their dates; goals by their progress entries. The add-activity and add-goal windows are separate. Activity rows show only the date; goal rows carry the "Progressed" label. Evidence cards show only the date, not "Took place" or "Progressed".
- The information button beside the quarter filter explains the filter rule, the quarter windows, and completion.
- Completion is per person and outcome, recorded once per financial year with a reason; later quarters say "Already achieved in [quarter]" while evidence stays editable.
- Keyboard support, reduced motion, AA contrast, bottom sheets, and a checkbox boundary meeting 3:1 non-text contrast.

## Direction contract

**THESIS:** The portfolio belongs to the person; the priority outcome is the lens and the quarter is the time frame. Refuse the fitness framing, the equal-weight dashboard, the landing-page type scale, and the checkbox completion: search, compact fields, dated evidence cards, a recorded completion with a reason, and separate add tasks.

**OWN-WORLD:** The reference's editorial Apple language, rebuilt as a compact functional app: white paper, ink #0a0a0a, soft #f5f5f5 cards, hairlines, Instrument Sans, select-style fields, pill controls, tabular dates, small tracked meta labels, one translucent fixed header. No colour accents; hierarchy comes from scale, weight, and space.

**STORY:** The visitor opens on Amaia's Outcome Portfolio, Q1, and "Be kinder to myself". They search or scan two columns of dated cards, open separate Add activity and Add goal windows, tick evidence into the outcome, then press Complete. The confirmation asks why; the reason is recorded. A later quarter shows "Already achieved in Q1 2026" while evidence remains editable. Person switch changes the portfolio title, plan label, evidence and completion record.

**FIRST VIEWPORT:** A fixed, translucent 64px header with "Mahitahi Outcomes Tool" at left. Below it, the person pill left and the search field right, then a compact "[First name]'s Outcome Portfolio" title, then one bordered filter panel: Financial quarter row (field plus info button), then Priority outcome row (field, Complete button, status/reason, helper text). The evidence section follows with two hairline-topped columns of soft dated cards, activities left and goals right, each ending in an add row.

**FORM:** Operate, code-led by mode. The surface is precisely specified and the world is pinned whole by the brief; no direction roll. seed: none (pinned) — "make a site that looks like 'PietroAristonCoachingSite', same 'apple look and feel'".

**FINISH:** unreviewed and undocumented is unfinished; this build ends with the finish review, the verdict, DESIGN.md, and every shipping raster carrying its provenance.

## Unresolved decisions

Q1 is pinned at 30 Jul–30 Sep 2026. Q2–Q4 boundaries are inferred to complete the financial year and are exposed in the information popover for correction.
