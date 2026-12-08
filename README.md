# Evalio v1.0 — Application Foundation
Static GitHub Pages PWA for teachers. Firebase email/password authentication, display name, private subject/class records, and installable shell. Quiz and rubric modules are intentionally deferred. No paid API or Cloud Storage required.

Publish from main / root in GitHub Pages. Compare the included Firestore rules with the rules already published in Firebase; the app uses evalio_users/{uid}/subjects and classes. Deploy matching rules in the Firebase console before testing. Rules in this repository are not automatically deployed. Test sign-up, login, reset, record creation/deletion, and isolation between two accounts using sample data. Offline shell only: Firebase sign-in and records require connectivity; CDN modules are not cached by the service worker. Do not enter real student data until security and school privacy requirements are verified.

## v1.1
Question Bank: six question types, search and filters, editing, duplication, CSV template/import/export. Import adds new records (max 400), never overwrites. Deploy updated firestore.rules before using the bank. Subject labels are free text. CSV exports contain private exam content; open as text when importing into spreadsheets to avoid formula interpretation. No live Firebase or device tests performed.

## v1.2
Examination builder with manual and random filtered selection, sections, ordering, preview, duplication and saved question snapshots. Maximum 200 questions and 700 KB serialized content. Uses examinations under the private UID workspace. Repository rules now mirror the previously supplied frozen baseline; no console change if already published. Printing and randomized exam versions are deferred to v1.3. Live tests pending.

## v1.3
Generate/print saved examinations, sets A–D, within-section question shuffle, eligible choice shuffle, matching numbered answer keys, school/teacher/date headers, A4/Letter/Legal print styles. Saved sets use examVersions under the existing frozen rules. Print/PDF depends on browser and OS. Sets can coincidentally have identical order; saved sets remain independent of later exam edits. No live device testing.

## v1.4
Rubric builder: analytic, holistic and checklist templates, editable performance levels and criterion descriptors, configurable maximum points and weights, sample oral presentation/essay/group reporting rubrics, search, duplication, deletion and A4 print preview. Stored under rubrics in existing UID workspace; no rules changes. Analytic scores normalize level score by highest level; checklist uses binary weighted criteria. Actual student scoring is deferred to v1.5. Live tests pending.

## v1.5
Student and group directories with class assignment and archive/restore; individual/group rubric assessments, one-tap ratings, weighted points and percentage, feedback, saved rubric and group snapshots, filtered history and CSV export. Group assessments are one shared record, not individual grades. Existing frozen rules cover students, groups and assessments. Live device/Firebase tests pending.

## v1.6
Analytics: active rubric assessment percentages, equal-record averages, class and recipient summaries, distribution, date/activity/type/class filters, CSV. Backup: online JSON export of allowlisted workspace collections, same-UID missing-only transactional restore, timestamps preserved. No auth credentials/profile export; no overwrite/delete; not an atomic workspace snapshot; restore limits 20 MB/5,000 records and can resume after interruption. Keep backups private. Rules unchanged. Live tests pending.

## v1.6.1
Demo Workspace menu for sample@gmail.com only (client UI restriction; Firestore owner isolation unchanged). 773 fictional records; deterministic IDs, transactional missing-only load and marker-checked reset. Edited original demo records are removed by reset; manually created copies are not. Profile name is not modified. Keep app online; retry interrupted operations. Dataset counts, references and scores checked; live Firebase tests pending.

## v1.6.2
Compact UI pass: Subjects and Classes accessible from Dashboard, removed from sidebar; icon-only Delete actions with accessible labels; uniform 46px single-line controls including iOS date inputs; reduced spacing with 44px touch targets. No database changes. Device verification pending.

## v1.6.3
Subtle inset focus indicators, actual active sidebar page, dashboard collapsible subject/class lists (initially expanded), shared rotating FAB and separate add dialogs, custom directory deletion confirmation. No schema/rules changes. Device tests pending.

## v1.6.4
Sidebar heading receives initial focus; smaller typography, swipe-left saved record actions with confirmation, keyboard Delete/Shift+F10 and context-menu alternatives. Student/group archive semantics retained. Device testing pending.

## v1.6.5
Dashboard-only dynamic viewport layout with independently scrolling subject/class lists, adaptive flex allocation, animated section collapse/expand and reversible FAB transitions. Reduced-motion preference respected. Other pages retain normal scrolling. Very short viewports may constrain list space; device testing pending. No data changes.

## v1.6.6
Permanent equal-height viewport-bounded dashboard panels, padded and softly masked internal scroll edges. Shared FAB for top-level creation in Question Bank, Examinations, Rubrics, Students/Groups and Assessments; exam section and rubric level/criterion creation also use FAB. Contextual add-questions and modal submission controls remain inline. No data changes. Device testing pending.

## v1.6.7
Question Bank FAB includes CSV actions; all records initially visible with live filters; repeat entry preserves classifications and clears question content. In-app confirmation, date calendar, validation and status toast; modal scroll containment and welcome checkbox styling. Native select menus, keyboard, file picker, downloads and printing remain browser-managed. Device tests pending.

## v1.6.8
Dashboard FAB bulk deletion, local classification suggestions, normalized duplicate-choice validation, inline question errors, incremental question saves, debounced filtering and reduced mutation observer work. Slow shared operations show a working indicator. No schema/rules changes. Clear All affects only loaded subject/class entries; batches over 400 are not globally atomic. Device performance testing pending.

## v1.6.9
Subject-scoped topic and subject/topic-scoped competency suggestions; two-column dashboard lists; reset dashboard FAB submenu on reopening; explicit new/edit focus for question, dashboard and student/group/assessment dialogs. Keyboard display depends on browser gesture policies.

## v1.7.0
Adaptive dashboard, structured answer entry, compact examination rows. Existing matching records retain their legacy editor when not safely parseable. Existing storage and CSV format unchanged. Device testing pending.

## v1.7.1
Compact examination question actions, rubric level rows and collapsible criterion panels; sticky save/preview controls and accessible icon actions. No schema or rule changes. Browser/device verification pending.

## v1.7.2
Restore labeled section actions, SVG preview icon, non-floating editor footer, and measured paper-size previews shared with print output. Oversized items fall back to browser pagination. Device print verification pending.

## v1.7.3
Alphabetical multiple-choice and true/false options and answer keys; measured two-column option layout; compact rubric rating tiles and expandable descriptions. Existing scoring and records unchanged. Device testing pending.
