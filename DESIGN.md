---
name: Mahitahi Outcomes Tool
description: A paper-and-ink wellbeing outcome portfolio where one quarter and one priority outcome frame dated evidence and a recorded completion.
colors:
  ink: "#0a0a0a"
  paper: "#ffffff"
  soft: "#f5f5f5"
  soft-strong: "#ececec"
  muted: "rgba(10, 10, 10, 0.6)"
  line: "rgba(10, 10, 10, 0.12)"
  line-strong: "rgba(10, 10, 10, 0.2)"
  control-line: "rgba(10, 10, 10, 0.55)"
typography:
  display:
    fontFamily: "Instrument Sans, Helvetica Neue, Arial, sans-serif"
    fontSize: "clamp(1.65rem, 2.4vw, 2rem)"
    fontWeight: 600
    lineHeight: 1.05
    letterSpacing: "-0.035em"
  headline:
    fontFamily: "Instrument Sans, Helvetica Neue, Arial, sans-serif"
    fontSize: "clamp(1.15rem, 1.6vw, 1.3rem)"
    fontWeight: 600
    lineHeight: 1.1
    letterSpacing: "-0.025em"
  title:
    fontFamily: "Instrument Sans, Helvetica Neue, Arial, sans-serif"
    fontSize: "0.92rem"
    fontWeight: 600
    lineHeight: 1.35
    letterSpacing: "-0.012em"
  body:
    fontFamily: "Instrument Sans, Helvetica Neue, Arial, sans-serif"
    fontSize: "0.82rem"
    fontWeight: 400
    lineHeight: 1.5
    letterSpacing: "0em"
  label:
    fontFamily: "Instrument Sans, Helvetica Neue, Arial, sans-serif"
    fontSize: "0.75rem"
    fontWeight: 700
    lineHeight: 1.3
    letterSpacing: "0.1em"
rounded:
  pill: "999px"
  sheet: "20px"
  dialog: "18px"
  panel: "16px"
  card: "14px"
  field: "12px"
  inset: "10px"
spacing:
  xs: "0.25rem"
  sm: "0.5rem"
  md: "0.75rem"
  lg: "1rem"
  xl: "1.5rem"
  "2xl": "3rem"
  "3xl": "4rem"
components:
  button-primary:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.paper}"
    rounded: "{rounded.pill}"
    padding: "0.45rem 0.9rem"
    height: "2.55rem"
  button-primary-hover:
    backgroundColor: "{colors.paper}"
    textColor: "{colors.ink}"
  button-completed:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.paper}"
    rounded: "{rounded.pill}"
    padding: "0.45rem 0.9rem"
    height: "2.55rem"
  button-ghost:
    backgroundColor: "transparent"
    textColor: "{colors.ink}"
    rounded: "{rounded.pill}"
    padding: "0.45rem 1rem"
    height: "2.35rem"
  field-select:
    backgroundColor: "{colors.paper}"
    textColor: "{colors.ink}"
    rounded: "{rounded.field}"
    padding: "0.35rem 0.45rem 0.35rem 0.85rem"
    height: "2.55rem"
  search-field:
    backgroundColor: "{colors.paper}"
    textColor: "{colors.ink}"
    rounded: "{rounded.pill}"
    padding: "0.15rem 0.35rem 0.15rem 0.7rem"
    height: "2.6rem"
  person-pill:
    backgroundColor: "transparent"
    textColor: "{colors.ink}"
    rounded: "{rounded.pill}"
    padding: "0.28rem 1rem 0.28rem 0.3rem"
    height: "3rem"
  filter-panel:
    backgroundColor: "{colors.paper}"
    textColor: "{colors.ink}"
    rounded: "{rounded.panel}"
    padding: "0.15rem 1rem"
  evidence-card:
    backgroundColor: "{colors.soft}"
    textColor: "{colors.ink}"
    rounded: "{rounded.card}"
    padding: "0.8rem 0.9rem 0.85rem"
  add-evidence:
    backgroundColor: "transparent"
    textColor: "{colors.ink}"
    rounded: "{rounded.field}"
    padding: "0.6rem 0.85rem"
    height: "3rem"
  icon-button:
    backgroundColor: "transparent"
    textColor: "{colors.muted}"
    rounded: "{rounded.pill}"
    size: "2.1rem"
---

# Design System: Mahitahi Outcomes Tool

## Overview

**Creative North Star: "The Quiet Outcome Ledger"**

The Quiet Outcome Ledger is a working page, not a pitch. It takes the pinned editorial world of white paper, near-black ink and Instrument Sans and compresses it into an app: one fixed translucent header, a compact portfolio title, one bordered filter panel, and two columns of soft, dated evidence cards. There is no chromatic accent and no equal-weight dashboard. Hierarchy comes from scale, weight, spacing, and two hairline-topped columns.

The ledger is read through two decisions: the financial quarter is the time frame, and the priority outcome is the lens. Person and search sit above; the filter panel holds the quarter first and the priority outcome second, with the outcome's description directly beneath its field and Complete beside it. Evidence is split into activities and goals, each card carrying only the latest date in the quarter, and each column ending in its own add row. Completion is a recorded decision: a required-reason dialog, then a disabled black Completed pill with a check and the reason in quotes, and later quarters saying "Already achieved in [quarter]".

The system stays quiet in motion as well: 140–260ms state transitions, transform-and-opacity entrances, a short stagger that stops growing after the sixth card, and a reduced-motion fallback. The palette never signals state with colour; language, ink weight, and soft surfaces do that work. The page chrome stays free of demo badges and footer notes.

**Key Characteristics:**
- Achromatic paper-and-ink palette; soft grey is the only content surface.
- Compact functional ramp: 32px portfolio title, 21px evidence heading, 15px card titles, 13px copy, 12px metadata.
- One 1200px container under a fixed 64px translucent header.
- One bordered filter panel ordered Financial quarter, then Priority outcome.
- Two hairline-topped evidence columns ending in separate add rows.
- Pill actions, rounded select fields, circular utility buttons.
- Flat evidence cards; layered soft shadows only on floating menus, popovers and dialogs.
- Completion as a required-reason dialog and a disabled black Completed pill with a check, never a checkbox.

## Colors

The palette is strictly achromatic: ink on paper, one soft grey for content, and alpha steps of ink for text and rules. There is no secondary or tertiary accent.

### Primary
- **Ink** (#0a0a0a): all full-strength text, primary pill fills, avatar discs, focus rings, and selected menu marks. It is the only strong colour in the system.

### Neutral
- **Paper** (#ffffff): page, field, menu, popover and dialog surfaces; text on ink.
- **Soft Paper** (#f5f5f5): evidence cards, empty states, hover washes, and the clear-search disc.
- **Soft Paper, Strong** (#ececec): clear-search hover only.
- **Muted Ink** (rgba(10, 10, 10, 0.6)): descriptions, helper text, dates, counts, field labels, metadata, and placeholders.
- **Hairline** (rgba(10, 10, 10, 0.12)): row separators, field outlines, and panel borders.
- **Strong Hairline** (rgba(10, 10, 10, 0.2)): hover and expanded field outlines, and circular icon borders.
- **Control Line** (rgba(10, 10, 10, 0.55)): the 1.5px checkbox boundary, kept separate to preserve 3:1 non-text contrast.

### Named Rules
**The No Colour Accent Rule.** The palette is achromatic. Completion, selection and state are carried by ink and soft surfaces and by explicit language ("Not completed", "Achieved in Q1 2026"), never by green, red, amber or any chromatic status colour.

**The One Soft Surface Rule.** Soft paper (#f5f5f5) belongs to content surfaces and interaction washes—evidence cards, empty states, and interaction washes—and is never a page or section background.

**The Hairline Discipline Rule.** Rules are alpha ink, not grey paint: 12% for structure, 20% for emphasis, 55% for the checkbox boundary. Borders stay at 1px except that 1.5px control boundary; no decorative or one-sided accent bars.

## Typography

**Display Font:** Instrument Sans (with Helvetica Neue, Arial, sans-serif)
**Body Font:** Instrument Sans (same stack)
**Label Font:** Instrument Sans (same stack)

**Character:** A single humanist sans used at compact functional sizes. The editorial character comes from tight negative tracking on the title and tracked uppercase field labels, not from a second face or a display face.

### Hierarchy
- **Display** (600, clamp(1.65rem, 2.4vw, 2rem) / 26.4–32px, 1.05, -0.035em): the person's Outcome Portfolio title; 1.6rem (25.6px) at 700px and below.
- **Headline** (600, clamp(1.15rem, 1.6vw, 1.3rem) / 18.4–20.8px, 1.1, -0.025em): the Evidence section heading.
- **Title** (600, 0.92rem / 14.72px, 1.35, -0.012em): evidence card titles; column heads are 0.95rem (15.2px), and the selected outcome value is 1rem (16px) at -0.02em.
- **Body** (400, 0.82rem / 13.12px, 1.5): card descriptions; empty-state and add-row copy is 0.84rem (13.44px), as is the outcome helper; completion state and reason are 0.75rem (12px).
- **Label** (700, 0.75rem / 12px, 1.3, 0.1em, uppercase): Financial quarter, Priority outcome, confirmation labels and group heads (0.11em). Dates and counts are 12px too, but sentence case and tabular rather than uppercase.

### Named Rules
**The Text Floor Rule.** Functional metadata never drops below 0.75rem (12px): dates, counts, field labels, helper and status copy, and menu meta. No text anywhere goes below 11px; the only sub-12px exceptions are the 11.2px avatar initials and the 11.52px skip link.

**The Functional Scale Rule.** This is an app, not a landing page: display tops out at 2rem (32px), the evidence heading at 1.3rem (20.8px), card titles at 0.92rem (14.72px), and body at 0.82rem (13.12px). Do not restore 3.5rem titles or hero-type scale.

**The Tabular Date Rule.** Dates, counts and summary numerics use `font-variant-numeric: tabular-nums`. Card dates are right-aligned and sentence case; they are not another uppercase label.

## Layout

The page is a single 1200px container—`min(1200px, 100% - 2 × gutter)`—with a gutter of `clamp(1.25rem, 4vw, 2.5rem)`, under a fixed 64px header. The page head stacks the person pill and search field, the portfolio title, and one bordered filter panel. The filter panel is a 16px-radius outline with two rows separated by a 1px hairline: a 7.5–9.5rem label column and a control column. The quarter row is the field plus a 2.1rem info button; the outcome row is the field (up to 32rem), the Complete button, and the outcome description directly beneath the field. On desktop the outcome row reads across field, action and open space—no equal-weight tile.

Evidence follows on a hairline-topped section: an Evidence heading, then two equal columns—activities left, goals right—separated by `clamp(1.75rem, 4vw, 4rem)`. Each column opens with a 1px ink top rule, its title and count, then 0.6rem-spaced soft cards, then a full-width add row. At 880px and below the two columns become one. At 700px and below the person meta hides, search goes full width, filter labels stack above their controls, and the info popover becomes a fixed bottom panel. At 640px and below the add dialogs become inset bottom sheets; at 400px and below the quarter trigger label wraps instead of truncating. Section padding stays modest: page head `clamp(1rem, 2.5vw, 1.5rem)` top and `clamp(1rem, 2vw, 1.5rem)` bottom; evidence `clamp(1.25rem, 2.3vw, 1.75rem)` top and `clamp(3rem, 5vw, 4.5rem)` bottom. 

### Named Rules
**The Quarter-Lens Rule.** There is one filter panel and its order is fixed: Financial quarter first, Priority outcome second. The quarter is the time frame and the priority outcome is the lens; never split them into separate filter chrome or an equal-weight dashboard of controls.

**The Two-Column Ledger Rule.** Evidence is two columns of activities and goals, each with a 1px ink top rule and its own add row. It is not a card grid or a tile dashboard; at 880px and below the ledger becomes one column.

**The One Fixed Header Rule.** The header is 64px, fixed, and translucent—84% paper with `saturate(180%) blur(20px)` where backdrop-filter is supported—closed by a 1px hairline. It carries the brand only.

## Elevation & Depth

Cards are flat. The depth system is tonal first—soft grey cards with a 1px 6% ink border on white paper—and shadowed only for surfaces that detach from the page: menus, the info popover, the add sheets, and the completion dialog. Shadows are large, soft and ink-tinted, with a low-offset second layer; the dialog backdrop is 34% ink. There are no zero-offset halos, no hard offset shadows, and hover never lifts a flat control.

### Shadow Vocabulary
- **Floating menu / popover** (`box-shadow: 0 1.5rem 3.75rem rgba(10, 10, 10, 0.16), 0 0.125rem 0.5rem rgba(10, 10, 10, 0.06)`): person, quarter and outcome menus; the quarter info popover.
- **Add sheet** (`box-shadow: 0 2.5rem 6rem rgba(10, 10, 10, 0.3), 0 0.125rem 0.5rem rgba(10, 10, 10, 0.08)`): the Add activity / Add goal dialog.
- **Completion dialog** (`box-shadow: 0 2rem 5rem rgba(10, 10, 10, 0.28), 0 0.125rem 0.5rem rgba(10, 10, 10, 0.08)`): the reason-confirmation dialog.
- **Menu focus** (`box-shadow: inset 0 0 0 2px #0a0a0a`): keyboard focus on a menu option, replacing the global outline inside the floating panel.

### Named Rules
**The Flat Card Rule.** Evidence cards never carry a shadow. Their depth cue is the #f5f5f5 fill and a 1px 6% ink border; hover changes do not lift them.

**The Lift-Only-When-Floating Rule.** Shadow means "detached from the page". Use it only on menus, popovers and modal dialogs; flat controls respond with fill and border changes.

## Shapes

Actions are pills (999px): Complete, Done, Mark complete, Cancel and the search field. Fields and panels are rounded rectangles: 12px selects, 16px filter panel and menus, 14px evidence cards, 18px completion dialog, 20px add sheet, and 10px inset controls. The checkbox is a 0.42rem (6.72px) rounded square, and avatars, info, close and chevron affordances are circles. Borders are 1px hairlines, with a 1.5px boundary on checkboxes. There are no square corners, no nested cards, and no accent strip down one side of a panel.

### Named Rules
**The Pill-for-Actions Rule.** Pills are for actions and search; containers are rounded rectangles. A pill is never a container, and a panel is never fully round.

**The Circle Utility Rule.** Avatar, info, close, add-plus and chevron affordances are circles with 1px borders; on hover or open, the chevron's disc fills ink and the glyph inverts.

## Components

### Buttons
- **Complete (incomplete):** paper/transparent fill, 1px ink border, ink text, no check icon, 999px pill, 0.78rem/500 label, min-height 2.55rem (40.8px), padding 0.45rem 0.9rem. Hover fills soft paper. **When complete:** ink fill, paper text, the 0.8rem check icon becomes visible, the button is disabled, and the label reads "Completed"; the state sentence and quoted reason remain visible below.
- **Dialog primary:** ink pill, 0.78rem/500, min-height 2.35rem (37.6px), padding 0.45rem 1rem. Hover inverts; the Mark complete instance stays disabled (soft fill, muted text) until the reason is non-empty.
- **Ghost:** transparent with a 1px hairline and ink text; hover fills soft with a strong hairline.
- **Focus:** the global 2px ink outline with 3px offset.

### Fields and Search
- **Outcome selector:** paper, 1px hairline, 12px radius, min-height 2.55rem, padding 0.35rem 0.45rem 0.35rem 0.85rem; 1rem/600 value and a 1.85rem circular chevron. Hover fills soft with a strong hairline; open fills soft with an ink border, and the chevron disc fills ink and rotates.
- **Quarter selector:** the same shell with a 0.85rem/500 value and a 23rem max width; the label wraps rather than truncating at 400px and below.
- **Search:** 999px pill, min-height 2.6rem, 0.95rem muted magnifier, 0.84rem input, 1.65rem soft clear disc. Focus-within gets a 2px ink outline at 2px offset; the native WebKit search cancel control is suppressed.
- **Textarea:** 1px hairline, 10px radius, 0.86rem copy, min-height 5rem; focus adds an ink border and a 2px ink outline.

### Person Pill
A 3rem pill with a 1px hairline, a 2.35rem ink avatar with 11.2px initials, a 0.88rem/600 name, and 12px muted plan/week text. Hover fills soft and strengthens the hairline; the chevron rotates 180° when expanded; the plan/week meta hides at 700px and below.

### Filter Panel
One 1px hairline, 16px-radius panel with `0.15rem 1rem` padding. Rows use a 7.5–9.5rem label column and a control column, separated by a 1px hairline. Labels are 12px/700 with 0.1em tracking, uppercase. Quarter comes first, priority outcome second; the outcome helper sits beneath its field, Complete beside it, and the quarter's info button is a 2.1rem circle.

### Evidence Cards
Soft #f5f5f5, a 1px rgba(10, 10, 10, 0.06) border, 14px radius, and `0.8rem 0.9rem 0.85rem` padding. Each card shows only the latest matching date in the quarter, right-aligned at 12px tabular. Title is 0.92rem/600; description is 0.82rem/1.5 muted with a 56ch max measure. Empty states reuse the shell at 0.84rem. Refreshing cards run a 260ms row-in with a 22ms stagger capped at the sixth card.

### Add Rows and Menus
- **Add row:** a full-width outline control, 12px radius, min-height 3rem, 1.5rem plus disc, and 0.84rem label. Hover and focus fill ink and invert the text; the arrow slides in from -4px.
- **Menu:** paper, 1px 10% ink border, 16px radius, 0.4rem padding, floating shadow, set 0.55rem below its trigger. Options use a 10.4px radius; the selected label is 600 with a check; keyboard focus is an inset 2px ink ring. Quarter options pair label with range; outcome options pair a 01–10 index with the current-quarter evidence count or "No evidence" and, when achieved, a "Completed Q1 2026" badge; person options carry avatar plus plan/week.

### Dialogs
- **Add activity / Add goal:** separate native dialogs. Desktop: 42rem max, 20px radius, inset 1rem from the bottom. At 640px and below: an inset bottom sheet with 0.5rem margins and sheet-in/out animations. Each has a sticky group head, checkbox rows (1.3rem, 1.5px control-line border, 6.72px radius, ink fill and white check when checked), an "Added" state at the right, and a footer count with Done. Activity rows show a date only; goal rows show "Progressed" plus the date. Rows respect the current search and quarter.
- **Complete:** a centered 32rem dialog with 18px radius, paper surface, 1px separators between head, body and foot, and the dialog shadow. It names the outcome and quarter, explains the once-per-year rule, and requires a reason; Mark complete stays disabled until the reason is non-empty. Confirming disables the button to "Completed" and shows "Achieved in Q1 2026. Evidence can still be updated."—or, in a later quarter, "Already achieved in Q1 2026. Evidence can still be updated."—plus the reason in quotes. Completion is session-only.
- Both use native dialog focus trapping, 2.25rem circular close buttons, a 34% ink backdrop, and reduced-motion-safe close paths.

### Header
The header brand is 0.95rem/600 at -0.03em, alone in the fixed header. There is no top demo badge, no coach-view note, and no footer.

### Named Rules
**The Recorded Completion Rule.** Completion is a required-reason decision, not a toggle. Complete opens the confirmation dialog; the reason is mandatory; the recorded state is a disabled black Completed pill with a check, the state sentence, and the quoted reason; later quarters say "Already achieved in [quarter]" while evidence remains editable.

**The Separate Add Tasks Rule.** Add activity and Add goal are separate windows with separate row shapes: activity rows are date-only, and goal rows carry the "Progressed" label. Evidence cards never carry either label.

## Do's and Don'ts

### Do:
- **Do** keep the palette achromatic: ink #0a0a0a, paper #ffffff, soft #f5f5f5, alpha-ink rules; signal state with words and surface, not hue.
- **Do** hold the functional floor: metadata 0.75rem (12px), nothing below 11px, card titles 0.92rem (14.72px), body 0.82rem (13.12px), display no larger than 2rem (32px) on desktop.
- **Do** keep one filter panel ordered Financial quarter then Priority outcome, with the outcome description directly beneath its field and Complete beside it.
- **Do** show only the latest matching date on each evidence card, right-aligned and tabular; keep cards flat on #f5f5f5.
- **Do** keep Add activity and Add goal separate; show "Progressed" only in goal rows inside the add window.
- **Do** require a reason before completion; after recording, disable the button to "Completed", show the reason in quotes, and use "Already achieved in [quarter]" in later quarters.
- **Do** use 999px pills for actions, 12–20px rounded rectangles for fields and panels, circles for utility controls, and authored SVG at 1.5–1.6px stroke.
- **Do** keep keyboard paths complete: arrow/Home/End/Escape menus, native dialog focus trapping, visible 2px ink focus, a 3:1 control boundary, and reduced-motion fallbacks.
- **Do** keep the page chrome free of demo badges, coach-view notes, and footer bands.

### Don't:
- **Don't** add a chromatic accent, gradient, glow or status colour; hierarchy is scale, weight, space and the soft surface.
- **Don't** reintroduce a "Synthetic demo" badge, a "Coach view · synthetic profiles" note at the top, or a restored footer band.
- **Don't** restore landing-page display scale or a second typeface.
- **Don't** put "Took place" or "Progressed" labels on evidence cards.
- **Don't** make completion a checkbox or allow a reasonless completion.
- **Don't** combine the add-activity and add-goal windows into one.
- **Don't** turn evidence into equal-weight dashboard tiles or nest cards inside cards.
- **Don't** give flat cards shadows or hover lift; don't use hard offset shadows or zero-offset halos.
- **Don't** use pill-shaped containers or square-cornered controls.
