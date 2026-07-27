# Propagation Flow v2 — Section 5 Implementation Plan

All work lives in `src/routes/index.tsx` (the existing Figma-style demo canvas). No backend — this is a UI prototype with mock data driving realistic states.

## 1. Status eligibility (5.2)
- Extend `Promo` mock data with statuses: `Active | Upcoming | Stopped | Draft | Expired`.
- Selection checkboxes: `Expired` rows render disabled + tooltip "Expired rules cannot be propagated."
- Master checkbox selects all eligible **except** Global Rule and Expired.

## 2. Selection entry points (5.3)
- Keep Gmail-style multiselect. Add floating action bar (bottom of table) when ≥1 selected: count + broadcast icon + delete icon.
- Row 3-dot menu keeps "Propagate this rule".
- Global Rule banner: blue "Global rule not included" by default; flips amber "Global rule added — will propagate as-is" when manually checked.

## 3. Propagation Modal rework (5.4)
Header: `Propagate rules` / subtitle `X rules selected · Promotions · Search`.
Sections:
1. **Select destination** — existing "Select Sites" multiselect (with All Sites) OR "Select Site Group" single-select, divider between.
2. **Conflict resolution** — radios **Overwrite** (default) / **Incremental** with helper text from spec.
Inline warnings:
- Source==Destination → red block, CTA disabled.
- DEV→PROD → amber warning.
- Job already running → red block (reuses concurrency check).
CTA: `Run X propagation` (disabled until dest chosen) + Cancel link.
Clicking Run advances to Validation Prompt (does NOT start job yet).

## 4. Validation prompt + result (5.5, 5.6, 5.7)
New in-modal step (replaces modal body) after Run:
- Prompt copy from spec with `[Validate first]` / `[Proceed without validating]`.
- **Validate first** → foreground spinner (~1.2s mock) → **Validation Result** view:
  - Summary banner colored by worst status (green/amber/red).
  - Dependency table: name, type (Collection/Segment), status pill, affected rule count, deep link stub.
  - CTAs: `Proceed with propagation` / `Save draft and fix dependencies` / `← Back to rule selection`.
- **Proceed without validating** → jumps straight to job execution.

Mock dependency data: derive from selected rules (assign each promo 1–2 collection/segment names, mark a couple as missing on specific destinations).

## 5. Job execution + toast (5.8)
- On confirm: close modal, show persistent bottom-right toast `Propagation in progress. View status →` (custom sonner toast with action link; not auto-dismiss).
- Start a mock job in state (progress 0→100 over ~6s) so the summary page can display live progress.
- Concurrency: while a job is `running`, new Run attempts open the existing BlockedPropagationModal.

## 6. Site Cloning Summary page (5.9)
New screen (Screen 6) reachable from the toast link and Activity History:
- Progress bar + % (ticks from job state).
- Summary counts: Propagated / Skipped / Failed / Dependencies / Total.
- Destination breakdown table with expandable rows showing per-rule status; failed rows include reason + `→ Go to Collections` deep-link chip.
- Buttons: `Export Report` (toast stub), `Retry failed rules` (visible when failures>0, resets those rows to success in mock).

## 7. Activity History updates (5.10, 5.11)
- Add new event kinds: `Running`, `Success`, `Partial`, `Failed`, `Draft`.
- Each row shows conflict-resolution chip (Overwrite/Incremental) + `View details →` linking to Summary.
- Draft rows show `Resume` action which reopens the modal with saved selection.

## 8. Save Draft (5.11)
- From validation result, `Save draft and fix dependencies` stores `{selectedRuleIds, destination, mode}` in component state + logs a Draft event in Activity History.
- Resume reopens modal at destination step with values prefilled.

## 9. Structural additions in `src/routes/index.tsx`
- New components: `FloatingBulkBar`, `ValidationPrompt`, `ValidationResult`, `SiteCloningSummary` (Screen 6), `DraftBadge`.
- New mock stores at module scope: `dependencyCatalog`, `jobState` (via React state lifted to page root), `draftStore`, `activityLog`.
- Extend `Promo` type + seed data with 1 Upcoming, 1 Stopped, 1 Draft, 1 Expired.
- Add Screen 6 card to the existing canvas grid with the same visual framing as Screens 1–5.

## Out of scope
- Real backend, real validation, per-feature variants beyond Promotions (Banners/Facets reuse same UI later).
- Persistence across reloads (state only).

## Files touched
- `src/routes/index.tsx` (primary — all new components + state)
- No new packages required (sonner, lucide-react already installed).
