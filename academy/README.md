# Adobe Enterprise AI Enablement Academy

Independent portfolio reconstruction using illustrative employee data. This prototype has no connection to Adobe systems. Design 02 and the supplied assessment reference informed the layouts. The project brief describes 17 UI screens and seven strategic artifacts. The tracker was unavailable, so future route names are provisional.

**Implemented** — S06 Employee Learning Dashboard (index.html), AI Readiness Assessment (readiness.html), Personalized Learning Pathway (pathway.html), Learning Catalog (catalog.html), Firefly Course Overview (course.html) and Competency & Certification Center (certifications.html). The shared sidebar connects both dashboards, the course library, assessments, learning paths and credentials. Community is marked as planned.

## Run locally

From the extracted academy directory run `python3 -m http.server 3000 --bind 127.0.0.1` and visit http://127.0.0.1:3000/. No build, package manager or hosted assets are required. Use the same browser and origin to retain progress. The AM menu includes a confirmed demo reset.

## Shared architecture

- index.html contains the S06 semantic layout and loads deferred scripts in dependency order.
- shared/tokens.css defines the Source Sans 3 font, colors, spacing, shapes and layout dimensions. shared/system.css provides the responsive shell, typography, controls, cards, dialogs, progress bars and focus styles. Adobe red #EB1000 identifies the brand. Primary actions use Spectrum accent blue. Navigation uses a neutral highlight. Interactive blue #1473E6 marks progress. Darker blue #075DB8 improves small link contrast.
- shared/data.js owns employee identity, module records, competencies, assessment questions, pathway name, activities, guides and historical samples. Module sequence currently determines IDs. Preserve existing IDs and skill bindings if reordering the catalog.
- shared/store.js exposes Store.snapshot(), complete(id), assess(answers), register(), read() and reset(). Only changes are saved under adobe-academy:v1:am01 in localStorage. Changes dispatch academy-change and synchronize across same-origin tabs. Storage failure falls back to memory. There is no backend or authentication.
- shared/components.js creates the header, sidebar, modal, icon, card, button, list row and progress components. Templates assume trusted local catalog strings. Escape external data before connecting any live source.
- shared/navigation.js handles the menu and action dispatch. shared/spectrum.js defines the shared sidebar routes, shortcuts and account controls. shared/academy.js initializes the shell, search and common learning dialogs. screens/dashboard.js renders the S06 view from the store. screens/dashboard.css owns its layout. screens/readiness.js and screens/readiness.css provide the second screen. All pages use the same scripts in shared/ and the same localStorage key.
- assets/art contains generated illustrative artwork. The three course covers share a vertical sprite. assets/fonts and assets/icons include Source Sans 3 and Adobe Spectrum workflow icons with their licenses.

## Personalized Learning Pathway

The pathway uses screens/pathway.js and screens/pathway.css. The assessment and pathway share shared/learning.css. Direct links support pathway.html#modules, #skills and #recommendations. Tabs respond to the arrow keys, Home and End. The summary shows five modules around the next incomplete activity, so the initial view covers modules 7–11. All 12 are available in Modules. The duration is the sum of module estimates (225 minutes). Dashboard learning hours also include previous learning and workshops. Estimated completion adds one calendar day per 20 minutes of remaining activity, rounding up. The pathway badge is earned on completion of all modules. Certification also requires a passing assessment.

## Learning Catalog

The fourth route is catalog.html. Shared catalog metadata lives in shared/data.js. shared/catalog.js combines 12 pathway modules, 16 illustrative electives, six learning paths, four simulated workshops and three credentials with the active learner’s progress. screens/catalog.js and screens/catalog.css handle the catalog view. The global header search also includes catalog items.

Select multiple filters within one group to match any selected value. Different filter groups narrow results together. The type buttons mirror the content checkboxes. Type totals reflect the current search, role, level and bookmark filters. The initial mixed view has 41 results. Six appear per page. Most Relevant uses curated ordering. Duration sorts place credentials without durations last.

Bookmarks, elective completions and simulated workshop reservations persist in the shared store. Electives contribute learning time. Only the 12 assigned modules affect the primary pathway progress. Alternate learning paths show their modules in dialogs. Use the profile reset to restore starting values across all screens.

## Firefly Course Overview

The catalog, dashboard, pathway and search route module m11 to course.html. The initial illustration uses three completed lessons and a fourth in progress. A previously earned completion remains valid. The last lesson asks the learner to perform an external Firefly task and submit a short rationale. The prototype checks response length, does not grade creative quality and stores only the submission flag. Passing four of five knowledge questions and submitting the task awards module credit. The course check is separate from the AI readiness assessment. The Firefly score history persists across reloads.

The shared .sheet and .strip styles size sprite cells proportionally to their containers, with a small edge crop to prevent neighboring images showing through. Catalog grid and list cards, dashboard covers, pathway thumbnails and lesson previews use these rules.

## Competency & Certification Center

The Certifications route opens certifications.html. Its ring counts earned credentials divided by available credentials. The pathway bar counts completed modules. Four competencies use the existing readiness model and a fifth Firefly row reflects course completion. A competency at or above 70% is marked verified in this illustrative model. Firefly requires the full course. Historical assessment examples and earlier issued dates are fictional. New attempt scores come from the shared store. Pathway completion estimates use the same 20-minute daily pace as the pathway. The last credential is earned when the learner completes the pathway and passes the readiness assessment. These demo credentials are not issued by Adobe.

## Extending the app after approval

Add the approved route URL to Navigation.routes. Keep entry documents at the application root with the same shared dependencies, skip link, main landmark. Add view-specific code under screens. Call Navigation.init(routeId, Academy.act), render Store.snapshot() and subscribe to academy-change. Use shared components and store actions. Add new persistent fields with defaults and migrate existing IDs before changing the schema. Keep unapproved routes inactive. Register each completed screen here.

## Illustrative scoring rules

- Each course is a pathway module. Eight of twelve complete rounds to 67%. Modules 9 and 11 start at 75% and count toward completion only at 100%. Completing either one brings the pathway to 75%. Course cards prioritize unfinished activities. The full list is available under View all courses.
- The starting 390 minutes include previous activity. Completion adds only the remaining fraction of each module's estimated duration. Hours display to one decimal place.
- Readiness averages four scores (80, 75, 65, 68) for an initial 72%. Two meet the 70% target. Each newly completed module adds five points to its competency, capped at 100. The assessment has 12 scenario questions, three per competency. Each updated skill is 60% of its baseline plus 40% of its latest assessment percentage, plus any course gains. Round the skill to a whole percent and cap at 100. Readiness is the rounded mean of these four updated skills. The previous three-question demo score remains valid until the first new submission.
- Passing requires at least 80% correct overall (10 of 12). This assessment percentage is separate from overall readiness. A certificate also requires all twelve modules. A lower retake replaces the previous eligibility decision. Two earlier certificates are included in the demo.
- History stores submission time, overall and per-skill test percentages and the readiness snapshot. It does not store individual answers. Closing an unfinished assessment discards its answers. The plan prioritizes the lowest current competencies and recommends unfinished modules first. Resetting demo data clears history.
- Trends use illustrative historical samples. Time estimates follow the design reference and have not been validated in a learner pilot. Workshop registration and deadlines are simulated.

## Verification

Tested in Chromium at 320–1440 px. Click AI Readiness from Overview. Submit an assessment and retake it. Verify both dated entries after refresh, inspect your plan and open a course. Return to Overview and check the updated score. With the initial course progress, a perfect assessment yields 83% readiness. Use the profile reset to restore the starting state.

Automated axe checks reported no violations on the assessment landing page or question dialog at 1440 × 1024. A full WCAG 2.2 AA review, screen reader testing and cross-browser validation remain open.

## Home layout preview

Open home.html to review the scrollable Home variant. The original index.html dashboard remains available. Both use the same employee, progress, courses and assessments. Business and program metrics are illustrative. The 12 planned role-based paths represent a program target. Six paths are available in the current catalog. Manager View opens an impact summary.

## Firefly lesson and course details
Serve the academy directory with a static HTTP server and start at home.html. Continue Learning opens firefly.html, then lesson.html. Both screens use Data.workflowMods and Store.lessonProgress. The 6m 36s narrated slide is one lesson inside the 36-minute third module. Its progress is separate from overall pathway progress. The furthest playback position contributes 85%, including seeking, and saving the four-part practice prompt adds 15%. This illustrative tracker starts at 2m 48s. Reset progress restores that starting point. Browser storage holds the prompt locally. No grading or remote image generation occurs.

The lesson uses original text, reference photographs from Pexels ([white cup](https://www.pexels.com/photo/1566308/) and [latte](https://www.pexels.com/photo/851555/)) and synthetic speech (Piper en_US-lessac-low). Captions in screens/cues.js follow the MP3 in 18-second segments. The player loads the local audio as a blob over HTTP to support seeking on static servers.

The Course Details disclosure below practice expands in place. Resources and search link to lesson.html#course-details. The six related paths come from Data.catalog.paths. The previous course details URL redirects here.

## Responsible AI in Creative Work
scenario.html opens Module 4 from the outline on firefly.html or lesson.html. Both decisions require a correct answer. Learners can retry without penalty. Store.decisions persists successful choices and resets with the profile. The activity is ungraded and does not award certification.

### Module 4 photographs
Both workplace photographs are from fauxels on Pexels, included locally under the [Pexels license](https://www.pexels.com/license/).
- [Team discussion](https://www.pexels.com/photo/3184360/)
- [Reviewing a brief](https://www.pexels.com/photo/3184299/)
The direct scenario.html?feedback design preview illustrates a learner who completed Modules 1–3. Opening this example does not grant completion. Retry and normal course navigation use saved learner state.

## Spectrum light theme
Open home.html for the Academy landing page. My Learning opens index.html. Course screens include course.html, firefly.html, lesson.html and scenario.html. Assessment entry points are assessment.html and readiness.html. Catalog, pathway and certifications retain their existing URLs.

All 11 pages load shared/spectrum.css and shared/spectrum.js. The theme extends shared/tokens.css with neutral selection, 40 px primary controls, compact 18 px navigation icons, responsive gutters, focus styles and reduced motion. The Figma community light theme informed the navigation and buttons. Source Sans 3, larger learning text and course artwork remain project-specific. Use the same shared files and add new destinations to the menu in spectrum.js.

References
- [Figma Light Theme](https://www.figma.com/design/oGL6JWcbpyFw5yHDKsfxth/?node-id=41-11058)
- [Adobe spacing](https://spectrum.adobe.com/page/spacing/) and [iconography](https://spectrum.adobe.com/page/iconography/)
- [Spectrum overview on Design Systems Surf](https://designsystems.surf/design-systems/adobe)
- [Adobe workflow icon credits and license](assets/icons/CREDITS.md)

## Generating Images with Firefly
Module 5 (generate.html) extends the Spectrum shell. It opens in Try at step two with a sample banner prompt. Watch plays a four-step walkthrough. Try and Do require a landscape and a square image respectively. Review and approve both formats to save completion in Store.simulation. The prototype checks basic coffee keywords, word count, aspect ratio and self-review. Previews use local Pexels photographs and CSS cropping. No prompt is sent to an image generation service. Additional [dark cup reference](https://www.pexels.com/photo/312418/) via Pexels.

Module 3 uses a viewport-limited widescreen player with timed photo changes, chapter titles, short captions and local narration. The photo comparison and annotated prompt remain separate exercises below the controls.

## Screen 7 · Applied Project
project.html is Module 8 of Adobe Firefly Creative Workflows. Its default banner uses the same Pexels photo (851555) as the café lesson. The outline reflects stored learner progress. Drafts and submissions are saved locally per learner, including the selected 16:9 image, up to 1.5 MB. Use authorized sample content only. A submitted project is locked and awaiting review in the prototype. There is no remote submission or automated grade. The rubric totals 100% and requires at least 80% and responsible use. Resetting the learner resets the project too.

## Screen 8 — AI Creative Workflow
Open Resources → AI Creative Workflow or visit guide.html. The guide uses the shared navigation, search, Spectrum tokens and campaign photograph. Its page components and A4 print styles live in screens/guide.js and screens/guide.css. Store.saveChecks persists four local checklist flags exposed as Store.snapshot().guideChecks. Reset checklist clears those flags. Print includes current selections. Download PDF provides a blank, reusable sheet. Refresh the bundled PDF after content edits by printing the reset guide at A4 with backgrounds enabled and browser headers disabled.
