# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Stack

Static HTML/CSS/JS, confirmed in session. One self-contained page that opens from disk or any static server.

## Users

A kaiāwhina (wellbeing coach) and a whānau client reviewing the client's outcome portfolio together at a kaupapa Māori mental wellbeing service in Aotearoa New Zealand. The kaiāwhina drives; the client sees their own evidence. The demo uses synthetic profiles.

## Product Purpose

A demo of the Mahitahi Outcomes Tool for a kaupapa Māori mental wellbeing service: choose a person, a financial quarter and a priority outcome, then read and curate the whānau-centred evidence that supports that outcome in that quarter. Outcomes are aligned to Te Whare Tapa Whā and the wider whānau ora context. Evidence is shown as dated cards, split into activities (what the person did) and goals (what they progressed). A priority outcome can be completed once per financial year with a written reason.

## Positioning

A whānau-centred mental wellbeing outcome portfolio organised around one priority outcome and one financial quarter at a time, grounded in Te Whare Tapa Whā, not a fitness programme, task board, dashboard of equal-weight tiles, or landing page. The quarter is the time frame, the priority outcome is the lens, the evidence is dated cards, and completion is a recorded decision with a reason rather than a checkbox.

## Operating Context

A kaiāwhina and whānau client review the portfolio in a session or between sessions. The person switcher sits above the filter panel; the evidence search sits in the evidence toolbar, in line with the Activities and Goals labels. The page title is the person's Outcome Portfolio; the plan labels use oranga / whānau ora language. A single filter panel contains the Financial quarter first and the Priority outcome second. The priority outcome field has helper text describing the selected outcome and a "Complete" button beside it.

Pressing Complete opens a confirmation dialog that explains the consequence, names the quarter, and asks "Why do you consider it complete?" The reason is required. Confirming records the completion against that quarter for that person and outcome, disables the Complete button, and shows the reason. Later quarters say "Already achieved in [quarter]" while the evidence remains editable. The completion state is session-only.

Activities and goals are shown as dated cards. Cards carry only the date. The add-evidence window is separate for activities and for goals. The activity sheet lists activities from the quarter with dates only; the goal sheet lists goals with progress in the quarter and uses the "Progressed" label. Each sheet has its own local search and respects the quarter. Ticking adds instantly.

Q1 is user-pinned at 30 Jul–30 Sep 2026. Q2–Q4 are inferred and exposed in the information popover: Q2 1 Oct–31 Dec 2026, Q3 1 Jan–31 Mar 2027, Q4 1 Apr–29 Jul 2027.

## Capabilities and Constraints

- Three synthetic profiles: Amaia Apple (default), Tama Reweti, Sofia Chen.
- Ten shared kaupapa Māori mental wellbeing priority outcomes, aligned to Te Whare Tapa Whā and whānau ora: Taha hinengaro, Taha tinana, Taha wairua, Taha whānau, Whakawhanaungatanga, Mauri ora, Whenua, Te reo Māori, Mana motuhake, and Mahi.
- Evidence search across activity and goal titles and descriptions in the evidence toolbar; each add sheet has its own search.
- A single filter section ordered Financial quarter, then Priority outcome.
- Every outcome has a short description shown beneath the priority-outcome field.
- A financial-quarter filter with four quarters; each activity carries dates and each goal carries progress dates.
- Evidence is displayed as cards with the latest matching date in the selected quarter — no "Took place" or "Progressed" labels on the cards.
- Separate add-activity and add-goal windows. The activity window shows dates only; the goal window labels each row "Progressed".
- The evidence columns are filtered by quarter and the evidence search; the add sheets are filtered by quarter and their own search. Group counts and empty states reflect it.
- Completion is per person and outcome: a Complete button opens a confirmation box that explains the lock rule and collects a required reason. Once complete, the button is disabled and later quarters name the achievement quarter. Evidence remains editable.
- An information button beside the quarter filter explains the date rule and lists the quarter windows.
- Evidence changes, completion and search are session-only and reset on reload.
- No backend, accounts, real client data, or persistence claims.
- The content is a kaupapa Māori mental wellbeing / whānau ora outcome portfolio for an illustrative Māori health organization in Aotearoa New Zealand. It does not use fitness-training, strength-programming, or sports-performance framing, and it is not affiliated with any real iwi, hapū, or health provider.

## Brand Commitments

The visual language is pinned to the Pietro Ariston coaching site: white paper, near-black ink, Instrument Sans throughout, pill buttons, hairline rules, small tracked meta labels, a translucent fixed header, and a restrained monochrome palette. Apple-like clarity and restraint, applied to a compact functional app. The header brand is "Mahitahi Outcomes Tool"; the page title is "[First name]'s Outcome Portfolio"; outcome labels and plan names use te reo Māori with English glosses, and the evidence includes whānau, cultural and clinical supports. The type scale is deliberately functional rather than landing-page scale: the display title is about 32px at desktop, section headings about 21px, card titles about 15px, and body/description copy about 13px. Small functional labels stay at or above 11px.

The page carries no "Synthetic demo" badge, no "Coach view · synthetic profiles" note, and no footer. The synthetic provenance is recorded here rather than in the page chrome.

## Evidence on Hand

All names, outcomes, descriptions, activities, goals and dates are authored synthetic demo content, including the kaupapa Māori framing and te reo Māori text. No real whānau, client data, iwi or hapū endorsement, health provider, testimonials, benchmarks, or commercial claims exist and none may be fabricated as real.

## Product Principles

1. Whānau-centred: the portfolio belongs to the person and their whānau; the priority outcome is the lens and the quarter is the time frame.
2. Search and filters should make it quick to find evidence, not decorate the page.
3. Show evidence, do not decorate it: dated cards carry the page.
4. Completion is a recorded decision with a reason, not a toggle; once achieved, later quarters name the quarter and keep the evidence editable.
5. Add activity and add goal are separate tasks with separate windows.
6. Compact, functional typography over landing-page display scale.
7. Label the demo honestly; never imply real client data.

## Accessibility & Inclusion

Keyboard-operable dropdowns, search, information popover, completion confirmation and bottom sheet; visible focus rings; dialog focus trapping by the native elements; reduced-motion fallbacks; WCAG AA contrast for text and controls; a checkbox boundary token meeting 3:1 non-text contrast; a disabled completion button paired with visible state text and the recorded reason.
