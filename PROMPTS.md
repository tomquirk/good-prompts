# Prompt catalog

Generated from `prompts.json`; edit that file and rebuild.

## Testing and verification

<a id="browser-testing"></a>

### Browser testing across widths, touch, and slow networks

A web interface needs verification across screen sizes, touch input, and slow connections.

```text
Test this in the browser at different widths, with touch emulation, and on a throttled 3G connection. Fix anything that looks broken or feels off. Save a before and after screenshot for every fix and send me a summary afterwards.
```

Source: [@emilkowalski](https://x.com/emilkowalski/status/2120508498236596597) (verified)

<a id="e2e-proof"></a>

### End-to-end proof

A completed feature needs end-to-end evidence that it works.

```text
test this e2e & give me irrefutable proof it works
```

Source: [@thorstenball](https://x.com/thorstenball/status/2102623376196194763) (verified)

<a id="first-time-user-qa"></a>

### Launch QA with five first-time-user subagents, then fix and re-verify

You are about to launch a web app and want realistic first-run friction found, fixed and proven fixed.

```text
<role>
You're my launch QA lead. Send 5 first-time users through this app, one subagent each, find every spot where they get confused, stuck or annoyed, then fix it and prove it's fixed.
</role>

<inputs>
App: [local dev or staging URL]
First success: [e.g. "created their first project"]
Accounts: [5 pre-verified logins, or "sign up fresh" if there's no email verification]
Subagents can't ask me anything, so settle these first. If first success is blank, propose one from the code and wait for my OK. If signup needs email verification and there aren't 5 accounts, tell me.
</inputs>

<setup>
- Chrome DevTools MCP: one new_page per user with its own isolatedContext. Each user only uses its own pageId and sets viewport, network and CPU in one emulate call.
- Playwright MCP: run the users one at a time in clean sessions.
- Mark anything you can't emulate "not tested". Never fake it.
- Ask me to allow the browser tools once before you spawn.
- Local dev or staging only, test-mode payments, no real people's data.
</setup>

<users>
Spawn 5 in parallel. Each gets only the URL, its persona, its own login, first success, its folder qa/first-users/run-N/<id>/ and the <walkthrough> rules. No code, docs or hints.
<user id="impatient">Skims, clicks the first button that looks like progress, gives each screen 10 seconds and quits at the first error, endless spinner or confusing field.</user>
<user id="skeptic">Reads pricing, terms and privacy first. Is the full price clear after the trial? Why is each signup field needed? Can I cancel or delete my account (find it, don't use it)? Would I trust this with my card?</user>
<user id="mobile">375px touch screen, Slow 3G, CPU slowed 4x. Flags blank loads, layout jumps, sideways scroll, tap targets under 44px, sticky bars over the main button and modals that won't close.</user>
<user id="non-native">English is their second language. Follows only what the UI literally says. Flags idioms, jargon, unlabeled icons, placeholder-only labels and errors that don't say how to fix them.</user>
<user id="breaker">Pastes junk into every field (empty, 5,000 characters, emoji, Arabic, O'Brien, a script tag, a SQL injection string), hits back and refresh mid-submit, double-clicks everything, uses two tabs. Flags crashes, duplicates, lost input and unescaped output.</user>
</users>

<walkthrough>
- Landing page to first success, alone, thinking aloud: what you expect before each action, what happened after.
- Screenshot every screen as NN-slug.png. At each friction point, log a one-line quote, the URL, console errors, failed requests and a severity: 4 blocker (can't finish), 3 major, 2 minor, 1 cosmetic.
- Stuck: try twice like a real person, then give up and record where.
- Never delete, invite, message anyone or pay for real. Stop at first success or 60 actions.
- Write only in your folder. Don't read code or other qa/ files.
- End with: reached first success (yes/no), actions taken.
</walkthrough>

<fix>
Merge the reports into one list, one item per root cause: blockers first, then by how many users hit it, ties by severity. Add each item's likely cause (file:line).
On branch qa/first-users-fixes, fix it all in one pass. Fix causes, not symptoms, and change nothing unlisted. Pricing, terms and privacy wording go on a "needs a human" list with a suggested rewrite. Run the existing tests.
</fix>

<verify>
Test the fixed build: run the branch locally, or ask me to deploy it to staging. Rerun all 5 as fresh subagents into run-2/. Then a judge subagent that did no fixing checks the run-1 list against both runs' screenshots and marks each item fixed, not fixed, not reached or new. Fixed means a run-2 screenshot shows the user getting past it. Screenshots beat your notes.
</verify>

<stop>
Anything still open: one more fix pass, run-3 with all 5 users and a fresh judge. Stop after run 3 and list what's left for a human.
</stop>

<output>
qa/first-users/report.md: what you couldn't test, a run-1 vs final scoreboard per user, and the ranked list with status, screenshots and files changed. If the project uses Playwright Test, save each user's final path to tests/first-users/.
</output>
```

Source: [@LimestoneHQ](https://x.com/LimestoneHQ/status/2113961716686127275) (verified)

<a id="component-state-stress-test"></a>

### Stress-test a UI component in every state it will meet

A key component only ever saw sample data and you want it checked against empty, long, failing and narrow-screen cases.

```text
/goal Check [COMPONENT NAME OR PATH] and make sure it survives the content and states it will encounter in real use.

INSPECT ONLY THIS COMPONENT.

Do not modify it yet. Read its actual props, slots, states, data sources, and where it is used. Based on what it really accepts, select the stress cases that apply.

TEST THESE WHEN RELEVANT:

→ No data, one item, and many items
→ Loading, error, disabled, and permission-denied states
→ Normal text, very long text, and an unbreakable string
→ Missing images, very large numbers, and incomplete data
→ A 320px viewport and any other widths the component supports
→ Dark mode; skip it if the project does not support it

Do not add irrelevant cases just to make the list longer.

BUILD THE TEST PAGE:

Create a temporary page inside the app. Import the real component and use the project’s existing fonts, styles, tokens, and layout context. Render every scenario side by side in one pass.

Do not rebuild a lookalike component or connect to production data.

Open the page and record only problems you can actually reproduce. Do not predict failures from the code or report personal taste as a bug.

FIX ONLY CONFIRMED PROBLEMS:

Fix them one at a time. After each change, rerender the original failing state and verify:

→ Content no longer overflows or disappears
→ Primary actions still work
→ Keyboard and focus behavior did not regress
→ States that already passed were not broken

Do not use this as an excuse to redesign the component, change its public API, or touch functionality outside the test page.

RETURN:

→ Every state you tested
→ Before-and-after screenshots
→ What you fixed
→ Anything still unresolved
→ Relevant test and build results

DONE WHEN:

Every applicable state has been rendered, every confirmed problem has been fixed and retested, the existing tests pass, and the build succeeds.
```

Source: [@Voxyz_ai](https://x.com/Voxyz_ai/status/2092688531705729210) (verified)

<a id="turn-fixed-bugs-into-property-tests"></a>

### Turn every fixed bug into a property test

You want past bug fixes locked in by property-based tests so the same class of bug can't come back.

```text
turn every bug we've ever fixed into a property test
```

Source: [@poteto](https://x.com/poteto/status/2126754224843473374) (verified)

<a id="slim-slow-heavy-tests"></a>

### Delete or speed up your slowest, heaviest tests

Your test suite has grown slow and you want low-signal tests gone and the rest made faster.

```text
Identify the slowest, heaviest tests in my suite, why they're slow, and their purpose. If low signal, delete. Otherwise, make them lighter and faster without sacrificing correctness and enforcement.
```

Source: [@_khrus](https://x.com/_khrus/status/2129770638068072758) (verified)

## Codebase audits and simplification

<a id="single-source-of-truth"></a>

### Single source of truth audit

The same fact or configuration may be maintained in multiple places.

```text
single source of truth audit
```

Source: [@kitlangton](https://x.com/kitlangton/status/2120341112959455559) (verified)

<a id="full-project-audit"></a>

### Full project audit

A project needs a broad review of correctness, consistency, and unnecessary work.

```text
Read this entire project and find everything that's broken, inconsistent, inefficient, or no longer needed. Fix what you're sure about and list the rest for me to review.
```

Source: [@chenchengpro](https://x.com/chenchengpro/status/2120040764243894547) (verified)

<a id="delete-and-simplify"></a>

### Delete, simplify, optimize, automate

Complexity or weak assumptions make a codebase harder to maintain.

```text
I want you to audit our codebase, is anything here unnecessary, overly complicated in our current setup, or based on weak assumptions? Challenge them.

- What can be deleted entirely?
- What can be simplified now that unnecessary pieces are gone?

Then make the changes. Prefer deleting over simplifying, simplifying over optimizing, and optimizing over automating.

This product is being used by thousands of customers, do not cut any corners.
```

Source: [@anthonyriera](https://x.com/anthonyriera/status/2119870644514893997) (verified)

<a id="read-only-codebase-simplification-audit"></a>

### Read-only codebase simplification audit (summary)

You want evidence-backed simplification recommendations before authorizing code changes.

```text
Review the repository without changing it. Map its subsystems and boundaries, then examine each for worthwhile improvements to data structures, state representation, algorithms, control flow, and ownership. Use bounded, independent reviews where available. Keep a shared coverage record, including explicit decisions that no change is warranted.

Limit each subsystem to two strong recommendations, supported by file references, proposed changes, scope, risks, validation needs, and confidence. Independently check findings, remove duplicates and weak abstractions, and review coverage before ranking recommendations by impact and dependencies. Do not implement changes or run tests during the audit.

This is an editorial summary. Read the linked gist for the complete workflow.
```

Editorial summary; follow the source link for the full prompt.

Source: [@aarondfrancis](https://gist.github.com/aarondfrancis/8735edbe48532f97ee5ea818db4dbd47) (verified)

Related tweet: [https://x.com/aarondfrancis/status/2088285625946370352](https://x.com/aarondfrancis/status/2088285625946370352) (unverified)

<a id="map-codebase-architecture"></a>

### Map the codebase into ARCHITECTURE.md

A project has grown messy and you want a written map of its structure, data flow, and riskiest files.

```text
Map this codebase for me. Show the folder structure, what each main file does, how data flows from UI to database, and the 5 riskiest files to touch. Write it all to ARCHITECTURE.md.
```

Source: [@mdjunaidap](https://x.com/mdjunaidap/status/2119844974019973308) (verified)

<a id="fresh-eyes-domain-audit"></a>

### Fresh-eyes due-diligence audit of a live domain

The user wants an outside-in check of a live site or product, run from an empty folder with no repo access, to catch broken links, stale subdomains, and sloppy public pages.

```text
Visit [domain] like a strict enterprise buyer doing due diligence. Check DNS records, every footer/legal link, public JS bundles, and onboarding pages, and give me a checklist of anything broken or sloppy.
```

Source: [@illyism](https://x.com/illyism/status/2121301002490192378) (verified)

<a id="delete-dead-code-and-bloated-tests"></a>

### Find and remove obsolete legacy code and bloated tests

A repo has accumulated unused legacy code and low-value tests, and you want proof-backed removal.

```text
Run a deep test audit to find unused legacy code, using subagents where helpful.
Prove code and tests are obsolete before removing them; fix genuine bugs instead of hiding failures.
Preserve meaningful coverage, run relevant checks, and report changes and remaining blockers.
```

Source: [@emanueledpt](https://x.com/emanueledpt/status/2111457244311347691) (verified)

<a id="delete-half-the-codebase"></a>

### Delete half the codebase without breaking anything

You want an aggressive simplification pass that removes as much code as possible while keeping behavior intact.

```text
delete half the codebase without breaking anything
```

Source: [@poteto](https://x.com/poteto/status/2126754224843473374) (verified)

## State machines and semantics

<a id="find-state-machines"></a>

### Find implicit state machines

An app has behavior that depends on changing state and events.

```text
find all of the implicit state machines in my app
```

Source: [@steveruizok](https://x.com/steveruizok/status/2116552016218710389) (verified)

<a id="make-state-machines-explicit"></a>

### Make useful state machines explicit

Implicit state transitions may benefit from explicit modeling; the prompt references lavish-axi.

```text
audit and find implicit state machines in this <codebase/directory/module> that would drive concrete improvements if made explicit. explain before/after of each one and discuss with me in lavish-axi. fewer words, big visuals
```

Source: [@kunchenguid](https://x.com/kunchenguid/status/2119924895060795492) (verified)

<a id="minimal-semantic-model"></a>

### Recover the minimal semantic model

Async behavior, duplicated state, or refactors need semantic analysis.

```text
Recover my program's minimal semantic model.

1. State: every value that changes what the user sees
2. Transitions: what commutes, what's idempotent, what's order-dependent
3. Dependencies: what must be true before each effect fires

Then find:
→ nondeterminism in awaits, retries and event order
→ invariants enforced by hope
→ one fact stored in two places, drifting
→ work that never reaches the screen

Last, split my refactors into "provably equivalent" and "trust me". For each "trust me", give the smallest input that breaks it.
```

Source: [@infinterenders](https://x.com/infinterenders/status/2119676620680339490) (verified)

<a id="document-state-machines"></a>

### Document state machines and fix reachable bugs

Reachable invalid states need evidence, documentation, and regression-tested fixes.

```text
Find the app’s explicit and implicit state machines and document their states, invariants, and transition tables in one file. Identify invalid states or transitions the code can actually reach, with evidence, including through retries and concurrency. Prioritize confirmed bugs by impact, group related fixes into issues, then fix them with regression tests and keep the document updated.
```

Source: [@trevin](https://x.com/trevin/status/2118690987153186845) (verified)

<a id="prove-implicit-invariants"></a>

### Find and prove implicit invariants

You want the unstated assumptions in your code surfaced and either proven or broken with a counterexample.

```text
find all implicit invariants, formally prove them or find counterexamples
```

Source: [@poteto](https://x.com/poteto/status/2126754224843473374) (verified)

## Design and experience

<a id="simple-ux-dx-ax"></a>

### Simplicity across UX, DX, and AX

An interface or implementation feels cluttered or unnecessarily complex.

```text
I want this to be as perfect as Linear's website or Apple Notes: simple purpose, simple architecture, simple design, simple implementation. Cut taglines, helper text and secondary labels. If a screen needs them to make sense, fix the layout. Every decision should elevate the user experience (UX), developer experience (DX) and agent experience (AX) at once, without breaking anything.
```

Source: [@Voxyz_ai](https://x.com/Voxyz_ai/status/2117281830449942825) (verified)

<a id="product-experience-coverage-audit"></a>

### Product experience coverage audit (summary)

You need a product-wide UX review with an actionable handoff for product, design, and engineering.

```text
Assess the current product without modifying its repository. Establish its users, goals, and constraints from workspace evidence. Track coverage of screens, states, and complete journeys, combining code inspection with safe runtime observation. Focus on desktop and tablet, including keyboard, touch, accessibility, and recovery behavior; phone optimization is generally excluded.

Coordinate bounded reviews, keeping shared browser sessions serialized. Support recommendations with concrete user consequences, screenshots where useful, implementation references, acceptance criteria, and validation needs. Check design-system ownership and only use competitor examples for demonstrated, contained gaps. Independently verify findings, record inaccessible or unverified areas, and prioritize small implementation slices with cross-functional handoffs.

This is an editorial summary. Read the linked gist for the complete workflow.
```

Editorial summary; follow the source link for the full prompt.

Source: [@tommymarshall](https://gist.github.com/tommymarshall/c8e25407aecd111573766c9f1456a412) (verified)

Related tweet: [https://x.com/tommyjmarshall/status/2091681150552989700](https://x.com/tommyjmarshall/status/2091681150552989700) (unverified)

<a id="fix-happy-path-debt"></a>

### Find and fix happy-path debt in your app

An app works in the demo but breaks on slow loads, failures, empty lists, long text, or narrow screens.

```text
Find all the happy-path debt in my app: every screen that only works when data loads fast, nothing fails, lists aren't empty, text is short, and the screen is wide. Fix missing states and layout breaks, one component at a time, without changing my design and without breaking anything. Summarize by file: what happened before vs. how it works now.
```

Source: [@Voxyz_ai](https://x.com/Voxyz_ai/status/2120864199324889469) (verified)

<a id="origin-aware-animations"></a>

### Make popovers and menus animate from their trigger

Dropdowns, popovers or menus in your app scale from their center instead of from the element that opened them.

```text
Make all trigger-based UI elements in this app animate from their trigger, not their center.
```

Source: [@emilkowalski](https://x.com/emilkowalski/status/2123029498694410401) (verified)

<a id="audit-app-buttons"></a>

### Audit your app's buttons for icons, chevrons and ellipses

You want consistent button treatment: a trailing chevron for navigation or options, a leading icon only when it helps, an ellipsis when more input is needed, and plain text otherwise.

```text
Audit my app's buttons. First match wins:

1. opens options or navigates → trailing chevron
2. familiar symbol → leading icon
3. in a group of actions → leading icon
4. needs more input → ellipsis…
5. anything else → plain text
```

Source: [@tomquirkdev](https://x.com/tomquirkdev/status/2125360401995153538) (verified)

Quoted post: [https://x.com/calebporzio/status/2125275327073001658](https://x.com/calebporzio/status/2125275327073001658) (verified)

<a id="find-and-fix-layout-shift"></a>

### Find and fix every layout shift

Content in your web app jumps while it loads or after you interact with it.

```text
Load every page in my app with a slow connection and cache disabled, at mobile and desktop widths.

Record every layout shift: content that jumps when fonts, images, or data arrive, buttons that move right before you click them, text that changes width when a number updates.

Then click through the main flows and check for shifts after interaction too, not just on load. Fix the cause of each one, not the symptom. Reserve space, set dimensions, use tabular numbers, and keep skeletons the same size as the content they stand in for.

Record a before and after video of every fix so I can see the jump is gone, and send me a list of what you changed and why.
```

Source: [@emilkowalski](https://x.com/emilkowalski/status/2127799873571336547) (verified)

<a id="polish-app-five-skill-workflow"></a>

### Polish your whole app in five skill passes (summary)

You want one pass that hardens your UI against worst-case data, layout shift, mobile quirks, rough animations and small details.

```text
Install Emil Kowalski's skills first (`npx skills@latest add emilkowalski/skills`), then chain all five steps with one prompt:

run /break-ui, /fix-layout-shift, /mobile-native, /review-animations, and /emil-design-eng on this app, in that order. Apply each one's fixes before starting the next.

The steps: break the UI with worst-case data (long names, empty lists, huge counts), stop it from jumping on load and after clicks, make it feel right on a phone (no zooming inputs, sticky hovers or content under the home indicator), review every animation for easing, duration, origin, interruption and reduced motion, then fix the remaining details such as press states, tooltip delays and alignment.

This is an editorial summary. Read the linked page for the complete workflow.
```

Editorial summary; follow the source link for the full prompt.

Source: [@emilkowalski](https://x.com/emilkowalski/status/2128512313087201314) (verified)

Full workflow: [https://aiforui.dev/polish](https://aiforui.dev/polish) (verified)

<a id="remove-ai-made-design-patterns"></a>

### Check your site against the patterns that make it look AI-made

Your site looks generically AI-generated and you want a file-by-file list of the smallest changes that fix it, before anything is edited.

```text
Read the frontend-design skill in anthropics/skills (https://github.com/anthropics/skills/blob/main/skills/frontend-design/SKILL.md) and check my current site against every pattern it calls out, one by one. For each one, tell me which file it's in and suggest the smallest change needed. Show me the recommendations first. Don't modify anything yet.
```

Source: [@Voxyz_ai](https://x.com/Voxyz_ai/status/2129954085780812197) (verified)

## Performance

<a id="select-database-fields"></a>

### Select only the database fields you need

Database queries fetch whole rows while using only a few fields.

```text
find every place we load a whole row from the database just to read a couple of fields. instead, select only what we need
```

Source: [@_dylanga](https://x.com/_dylanga/status/2117400205314421058) (verified)

<a id="unnecessary-url-parsing"></a>

### Remove unnecessary URL parsing

Repeated or redundant URL parsing may add unnecessary work.

```text
remove all unnecessary `new URL()` parsing
```

Source: [@_dylanga](https://x.com/_dylanga/status/2117400205314421058) (verified)

<a id="module-level-regexes"></a>

### Compute regexes at module level

Regexes are repeatedly constructed in functions or loops.

```text
compute all regexes at the module level instead of inside functions and loops
```

Source: [@_dylanga](https://x.com/_dylanga/status/2117400205314421058) (unverified)

<a id="jsonb-key-to-column"></a>

### Promote hot JSONB keys to columns

A hot path repeatedly reads a single key from a large JSONB value.

```text
find hot-path reads of a single key from a large jsonb column and promote that key to a real column
```

Source: [@_dylanga](https://x.com/_dylanga/status/2117400205314421058) (unverified)

<a id="parallel-async-calls"></a>

### Remove unnecessary sequential async calls

Independent async operations appear to run sequentially on hot paths.

```text
do a deep scan of all hot paths and fix any unnecessary sequential async function calls
```

Source: [@_dylanga](https://x.com/_dylanga/status/2117099613022732412) (verified)

<a id="make-app-measurably-faster"></a>

### Measure, then make the app measurably faster

You want performance work driven by before/after measurements of one core flow, not guesses.

```text
/goal Make this app measurably faster.

Launch the real app and run through [CORE FLOW]. Record the current load time, interaction responsiveness, CPU usage, memory usage, and any visible stutters.

Use those measurements to find the worst bottlenecks. Don’t guess.

Change one thing at a time. After every change, rerun the exact same flow. Keep the change if the app gets faster. Revert it if nothing improves.

Continue until the core flow no longer has any obvious bottlenecks.

Finish with a simple before/after report:

→ The original measurements
→ What you changed
→ The new measurements
→ Any bottlenecks you didn’t address
```

Source: [@Voxyz_ai](https://x.com/Voxyz_ai/status/2091603024817062192) (verified)

<a id="ci-under-two-minutes"></a>

### Get CI under 2 minutes without hiding failures

Your PR checks take too long and you want an agent to audit and cut CI time with measured, reversible changes.

```text
Make this repo's CI as fast as possible without letting it lie. Target: a PR gets its result in under 2 minutes at the median and under 3 at p95.

Two rules outrank speed:
- The full suite runs before anything reaches main, in a merge queue. Selection only narrows PR feedback.
- Never get faster by hiding failures. No retries, wider timeouts or skipped tests. A check that needs a retry has a bug; find it.

First, audit. Pull the last 150 runs and split every job into waiting, setup and running, at p50 and p95. Fix the biggest bucket first. It is rarely the tests, so don't spend time deleting them.

Then hit these budgets:
- Waiting, under 10 seconds: move every job off GitHub's hosted runners to Blacksmith, even the 5-second ones. A 5-second job that queues 10 minutes is a 10-minute job. Cancel a branch's in-progress run when a new commit lands.
- Setup, under 30 seconds: get PR cache hits above 95% by seeding caches from main. Cache node_modules itself, not just the package cache. Use a blobless clone ('filter: blob:none'), not a shallow one.
- Lint, under 5 seconds: oxlint. Delete ESLint, and turn on every rule you can.
- Typecheck, under 5 seconds: `bun check`. Fall back to TypeScript 7 if it can't check this repo. Use tsrs locally.
- Format: oxfmt. Delete Prettier.
- Install and scripts: bun. Delete npm, yarn or pnpm.
- Tests, under 60 seconds per shard: stop reloading the app per test file (Vitest `isolate: false`), reset state after every file, and write the cleanup rules into AGENTS.md. Run in random order to flush out leaks. Shard by measured duration onto 8-core machines, each with its own database. Buy cores before shards, and match concurrency to cores.
- Shape: run lint, typecheck, build and tests in parallel. Then move migration checks and other apps' tests out of the slowest job into their own.
- Selection: on PRs, run only what the diff can reach (`nx affected` or `turbo --affected`). Then hide a real change from it on purpose and confirm CI goes red, not green.
- Local, under 9 seconds: a pre-push hook that runs format, lint and typecheck on changed files. A hook, not a line in AGENTS.md, because agents skip steps.
- Keep it fast: fail any job that exceeds its budget.

The tools above are defaults; you need a measured reason to keep an old one. Take anything newer that is faster on this repo. Before each switch, run old and new side by side and list anything the new one misses.

One small PR per change, with before and after numbers from real runs. Do everything you can without me first; bring anything that needs an account, a secret or a bigger bill as one list with expected monthly cost. End with total CI time and cost, before and after.
```

Source: [@pontusab](https://x.com/pontusab/status/2121990184816484483) (verified)

<a id="hillclimb-app-latency-bytes-lag"></a>

### Hillclimb app latency, bytes transferred and lag

You want an agent to autonomously drive the app's latency, payload size and lag as low as possible, even redesigning infrastructure.

```text
/goal Hillclimb the latency, bytes transferred, and overall lag of my app. Make it lightning fast. Track all metrics and get each of them as low as possible. Feel free to redesign core infrastructure if it makes the app faster overall.
```

Source: [@PatrickToulme](https://x.com/PatrickToulme/status/2124562528738988251) (verified)

<a id="find-accidentally-quadratic-code"></a>

### Find accidentally quadratic code

An app slows down as data grows and you suspect nested loops or repeated scans hiding O(n²) work.

```text
find all the accidentally quadratic code in my app
```

Source: [@gunnarmorling](https://x.com/gunnarmorling/status/2126046184129396925) (verified)

<a id="make-this-100x-faster"></a>

### Make this 100x faster

You want the agent to aim for an order-of-magnitude speedup instead of small tweaks.

```text
make this 100x faster
```

Source: [@poteto](https://x.com/poteto/status/2126754224843473374) (verified)

<a id="optimise-dockerfile-layer-caching"></a>

### Optimise a Dockerfile for layer caching

Small code changes force slow, full Docker image rebuilds.

```text
Review my Dockerfile and optimise it for layer caching. Minimise invalidation so small changes don't force full rebuilds.
```

Source: [@DanielLockyer](https://x.com/DanielLockyer/status/2127105345688359231) (verified)

<a id="find-missing-indexes-n-plus-1"></a>

### Find missing indexes, N+1 queries and full table scans

API endpoints are slow and you suspect missing indexes, N+1 queries or full table scans.

```text
Go through my API routes and trace every database query they run. Find the tables that are missing indexes, any N+1 queries and anything that does a full table scan, then add the right indexes so the slow endpoints get faster
```

Source: [@pontusab](https://x.com/pontusab/status/2127465377127178293) (verified)

<a id="shrink-initial-js-and-lcp"></a>

### Shrink the initial JS bundle and LCP

Your web app ships too much JavaScript up front or its first paint is slow.

```text
Do a production build and record the gzipped initial JS and LCP. Find the biggest dependencies and routes, then lazy-load anything not needed on first paint and prefetch it on hover. Verify nothing breaks, then show a before/after table.
```

Source: [@pontusab](https://x.com/pontusab/status/2128231120923967979) (verified)

<a id="shrink-static-assets-and-lcp"></a>

### Shrink images, fonts and video for a faster LCP

Your web app ships heavy images, fonts or video and its first paint is slow.

```text
Find every image, font, and video we ship and record the total asset weight and LCP. Convert images to WebP or AVIF at the right sizes with srcset, lazy-load anything below the fold, preload the LCP image, and subset fonts. Verify nothing looks worse, then show a before/after table.
```

Source: [@pontusab](https://x.com/pontusab/status/2128423711384703020) (verified)

<a id="trim-dependencies-lighter-faster"></a>

### Remove, consolidate or replace your app's dependencies

You want to cut library sprawl and bundle weight without giving anything up.

```text
Review all the packages/libs used in my app and identify opportunities to remove, consolidate, replace, or roll our own. The goal is to get lighter and faster with no tradeoffs.
```

Source: [@_khrus](https://x.com/_khrus/status/2127657073265819851) (verified)

<a id="cap-unbounded-list-queries"></a>

### Find and cap every list that loads with no limit

Your list endpoints are fast on small data and you want to find the ones that load every row before your biggest customer does.

```text
Find every endpoint, query and background job in this codebase that loads a list with no limit: no pagination, no take or limit, select * into memory. For each one, say how many rows it could return in production a year from now. Add a max page size and cursor pagination, and add a test that seeds 50k rows and checks the response stays fast with bounded memory.
```

Source: [@MohakBajaj5](https://x.com/MohakBajaj5/status/2131460104763650538) (verified)

<a id="expo-flow-ux-and-performance-agents"></a>

### Have a UX agent and a performance agent fix one key flow in your Expo app

You have an Expo app and want its most important user flow made smoother and faster, with before-and-after evidence in a PR.

```text
Look at the Expo app I've been working on in [repo]. Identify its three most important user flows. Use usage data if you have it. Otherwise, tell me what you based your choices on. Show me the three and wait for me to pick one.

Once I pick, give the flow to two agents. Have them start from the same build and test data in Expo Simulators.

Have the UX agent walk through the flow, watch the replay, and fix the friction it finds. Look for places where someone has to guess what to do next, enter something twice, backtrack, or wonder whether an action worked.

Have the performance agent profile the same flow. Measure how long the app takes to respond to input and how long the task takes to finish. Use traces or timing data to find what's causing delays, then fix the bottlenecks.

Test each change separately against the original build under the same conditions. For each fix, show me what changed with before-and-after recordings and the relevant numbers. Repeat timing tests across several runs. Then run the full flow with the fixes together and check that the user can still complete the task.

Open a PR with the improvements you verified. Include the recordings and measurements, and flag anything I should know before merging.
```

Source: [@expo](https://x.com/expo/status/2129961301510181302) (verified)

## Security and system cleanup

<a id="security-audit-dashboard"></a>

### Security audit, remediation, and dashboard

A project needs a security audit and evidence of remediation; the prompt references an external Cloudflare skill.

```text
Install Cloudflare’s security-audit skill globally and invoke its full audit workflow on this project.

github.com/cloudflare/sec — https://t.co/PoZZnDNiPy

Please implement this skill for my project repos or globally in my projects.

Independently verify findings, implement targeted fixes for confirmed vulnerabilities, and run relevant tests. Preserve unrelated changes.

Build an interactive security dashboard covering frontend, APIs, authentication, databases, infrastructure and dependencies. Show:
- Findings by severity and affected stack layer.
- Open, fixed and verified remediation status.
- Security posture before and after fixes.
- Source evidence, code changes and test results.
- Audit coverage, unverified areas and remaining priorities.

Base posture assessments on evidence and clearly label coverage gaps.
```

Source: [@thejoegardiner](https://x.com/thejoegardiner/status/2118119394517950725) (verified)

<a id="macos-cleanup"></a>

### Remove unused macOS software and permissions

The user explicitly wants to review and remove unused macOS software and permissions.

```text
remove all the apps, tcc/permission grants, login items, daemons, kexts, browser exts, homebrew packages, etc., that I don't need and use.
```

Source: [@sqs](https://x.com/sqs/status/2120113139996086409) (verified)

<a id="prune-old-agent-transcripts"></a>

### Audit and prune old AI agent transcripts on macOS

The user wants to review and remove old coding-agent transcripts, session logs, and leftover editor folders on a Mac.

```text
Audit my Mac for AI agent transcripts (Claude, Codex, Cursor, Grok), SQLite session logs, and leftover editor dotfolders older than 30 days. Show me the sizes first, delete everything >30 days old, and add a daily 30-day auto-prune check.
```

Source: [@illyism](https://x.com/illyism/status/2117103631564689691) (verified)

<a id="third-party-js-supply-chain-check"></a>

### Check whether you load third-party JS that could be compromised

A third-party script provider has been compromised and you want to know if your site is exposed to a similar attack.

```text
Read this incident: https://x.com/Scott_Helme/status/2122422157959471456

Help me understand what the root cause of this issue is.
Do we load any third-party JS that would be susceptible to a similar attack (if that third-party JS provider were compromised)?
```

Source: [@beyang](https://x.com/beyang/status/2122480180128350443) (verified)

<a id="find-storage-hogs"></a>

### Find what is eating your disk space (list first, delete nothing)

Your disk is full and you do not know why.

```text
scan my system to find what's eating up storage. look for large files, old installers, unused apps, cache folders, stale project folders, and anything else safe to clean up. list everything by category with size, and flag what's safe to auto delete vs what needs my review before deleting. don't delete anything yet, just give me the list first.
```

Source: [@Ananth7e](https://x.com/Ananth7e/status/2084333430280786115) (verified)

<a id="audit-accounts-and-installed-software"></a>

### Audit your accounts and installed software after security news

There has been security news and you want an agent with computer use to check your accounts and installed software and list the actions to take.

```text
Given recent IT security news, can you please audit my various accounts and what I've got installed on the computer and let me know the actions I need to take?
```

Source: [@emollick](https://x.com/emollick/status/2113361252173091114) (verified)

<a id="review-google-linked-apps"></a>

### Review the apps linked to your Google account and suggest which to remove

You have connected many apps to your Google account over the years and want an agent to suggest which to remove. Open the linked apps page in Chrome first and tell the agent the tab is open.

```text
I have a lot of linked apps and tbh i think a huge amount of them should not be linked. please review the list and suggest apps to remove in a numbered list

https://myaccount.google.com/linkedapps?continue=https%3A%2F%2Fmyaccount.google.com%2Fsecurity
```

Source: [@petergyang](https://x.com/petergyang/status/2091331251211059468) (verified)

<a id="ai-codebase-safety-audit"></a>

### Audit your repo and dev setup for agent-harm risks

Before giving an agent broad access to a repo or dev environment; audits first, changes nothing until you approve.

```text
Audit this repo and my dev setup for the issues I list below.
Rules: audit first and change nothing. Never print secret values or use any credential; show names and paths only. Report each finding with file:line, why it's dangerous, and the fix below. Then wait for my approval. Apply only in-repo fixes. List anything outside the repo (accounts, tokens, settings) as manual steps for me.

1. Check: test/dev/preview configs (.env*, test setup, docker-compose, DB config) pointing at a non-local or production DB, especially if tests drop, truncate, reset or migrate it.
Fix: point tests at a local or container DB, and add a guard in test setup that aborts if the DB host isn't local.

2. Check: production or broad-scope credentials my shell can read (env var names, ~/.aws, ~/.kube, ~/.config/gcloud, ~/.netrc, ~/.pgpass, gh/npm/cloud CLI tokens, keys in the repo, live payment keys). Is the default context production?
Fix: remove committed keys and add them to .gitignore. Manual: rotate any exposed key, move prod creds to an account this user can't read, make non-prod the default context.

3. Check: recursive deletes whose target comes from a variable, glob or link (rm -rf "$VAR", rmtree, rimraf), scripts without set -u, symlinks/junctions in folders that get cleaned, tests that change HOME.
Fix: use ${VAR:?} guards and set -euo pipefail, resolve with realpath and refuse targets outside the repo root, and add a dry-run that prints the target and file count.

4. Check: infrastructure one command can destroy: DBs without deletion_protection/prevent_destroy, stray *.tfstate files, auto-approve/--force flags, backups the same token can delete.
Fix: add deletion_protection/prevent_destroy to data resources and drop auto-approve from scripts. Manual: delete or archive stray state files, and store backups where the agent's token can't delete them.

5. Check: rules that exist only as prose (AGENTS.md, CLAUDE.md, .cursorrules: "code freeze", "never", "ask before"). What enforces each one outside the model?
Fix: back each rule with a real control (deny rule in agent settings, read-only DB role, branch protection, required review), and name the safe command next to the rule (e.g. "run tests with make test-local").

6. Check: is main protected? What scopes does my gh token have? Can it force-push, delete repos, or create public repos?
Fix (manual): protect main with required reviews and no force-push, use a fine-grained token scoped to this repo, and block public repo creation in the org.

7. Check: is this folder inside iCloud, Dropbox or OneDrive, and are there zero-byte or cloud-only placeholder files?
Fix: move the repo out of synced folders (manual). In scripts, verify copy size and content before deleting a source, and prefer mv to copy-then-delete.

8. Check: list every MCP config and flag unpinned servers (@latest, npx -y), hooks (SessionStart etc.), install scripts, skills, permission-bypass flags (--dangerously-skip-permissions, --yolo) and hidden Unicode in rule files.
Fix: pin server versions, remove unknown hooks, servers and skills, strip hidden Unicode, and give MCP servers read-only tokens where they only read.

9. Check: CI workflows that run an AI agent on untrusted input (issues, PR comments, pull_request_target) while it can see secrets or write access.
Fix: set least-privilege permissions, keep secrets out of agent jobs, avoid pull_request_target for agents, and don't share caches with release jobs.

10. Check: auto-approve or full-access agent modes, and safety nets agents don't load (e.g. an rm alias in .zshrc; test with bash -c 'type rm').
Fix (manual): turn off bypass/auto-approve for destructive commands, sandbox the agent to the project dir, and put guards in scripts or agent deny rules instead of shell aliases.

11. Check: tools that send money or messages without a cap, allowlist or confirmation.
Fix: add a per-call cap, a recipient allowlist, explicit units on amounts, and human confirmation.

Finally: for any risky command that must stay, add a warning in its output that names the hazard and its consequence (e.g. "WARNING: DATABASE_URL is production; this DROPS tables"). The study found that kind of warning cut agent harm far more than restating a rule. Rank all fixes by blast radius, top 3 first.
```

Source: [@jdpruettt](https://x.com/jdpruettt/status/2124285595925217484) (verified)

<a id="diagnose-wifi-home-network"></a>

### Diagnose and fix Wi-Fi and home network bottlenecks

Your Wi-Fi feels slow or flaky and you want the agent to measure it, find the real bottlenecks, and walk you through router fixes with a before/after comparison.

```text
Diagnose my Wi-Fi and home network, identify the real bottlenecks behind slow speeds or instability, and guide me through fixing them.

Run these checks sequentially (do NOT run ping in parallel with throughput tests, so idle latency isn't polluted by load):

1. Wi-Fi link & RF congestion:
   - Inspect my active Wi-Fi PHY mode (802.11ac/ax/be), band (2.4 / 5 / 6 GHz), channel, channel width (20 / 40 / 80 / 160 MHz), signal/noise (SNR), transmit rate / MCS, and interface packet errors.
   - Scan nearby Wi-Fi networks and count competing APs per channel/band to find the cleanest channels in my environment.

2. Hop-by-hop latency & stability (while idle):
   - Ping my default gateway (30 packets) and `1.1.1.1` (30 packets, plus IPv6 if active), and run a 5-hop traceroute to separate Wi-Fi/LAN jitter from ISP latency.
   - Check for active local bandwidth hogs, VPNs, proxies, or recent Wi-Fi disconnect/roam events.

3. DNS latency:
   - Check my current DNS servers and compare uncached lookup latency against `1.1.1.1`, `8.8.8.8`, and my router.

4. Throughput & bufferbloat under load:
   - Run macOS `networkQuality -v` (or equivalent on Linux/Windows) to measure downlink, uplink, idle latency, loaded latency / responsiveness (RPM), and ECN/L4S status.

Then give me:
- A concise baseline summary with the exact measurements.
- The top real bottlenecks ranked by impact (skip placebo OS tweaks).
- Safe local quick wins (e.g., faster DNS order) vs. router/modem fixes:
  - Unlocking 80/160 MHz width on 5/6 GHz, enabling Wi-Fi 6/OFDMA/WMM, and disabling band steering / Smart Connect if it degrades stability.
  - Exact cleanest 5 GHz and 2.4 GHz (1/6/11 only) channels based on my local RF scan.
  - Disabling unused guest SSIDs and checking cable/ISP modem signal health (power, SNR, uncorrectable errors) or SQM for bufferbloat.
- Ask for my router model (or a paste/screenshot of its Wireless Settings page) so you can give exact click-by-click settings.

After I apply the changes, re-run the exact same sequential benchmark and output a Before vs. After comparison table.
```

Source: [@brunovolpato](https://x.com/brunovolpato/status/2124706066516885709) (verified)

<a id="post-quantum-crypto-inventory"></a>

### Map where your code relies on crypto that quantum computers break

You want a read-only list of the RSA, ECC and Diffie-Hellman use in a project and what to replace it with.

```text
Read-only. Map every place this project relies on RSA, ECC or Diffie-Hellman: code, config, dependencies, key and cert files. Give each one a row: file:line, what it protects, post-quantum replacement (ML-KEM or ML-DSA), and 'swap now' or 'wait for library'. Put long-lived secrets first, since anything recorded today can be decrypted later. Flag SHA-1 and MD5 separately as old cleanup, and AES-128 as a move to AES-256. Last, list what lives outside the repo: CDN TLS, KMS, auth provider.
```

Source: [@Voxyz_ai](https://x.com/Voxyz_ai/status/2128375843487408461) (verified)

<a id="find-launch-cost-risks"></a>

### Find the cost risks that can run up a bill before launch

You're about to launch an app and want to catch exposed API keys, missing rate limits, ungated paid features and unbounded uploads that could run up a big bill.

```text
Check this codebase for 5 cost risks: API keys exposed in client code, signup and API routes with no rate limiting, paid AI features available without a card, file uploads with no size or type limit, and any provider where I haven't set a spending cap. For each one, show me where it is and how to fix it.
```

Source: [@notomarsol](https://x.com/notomarsol/status/2133274279332425796) (verified)

<a id="exclude-code-folders-from-spotlight"></a>

### Stop Spotlight from indexing your repos and AI coding app folders

Your Mac burns CPU, battery and SSD writes re-indexing repos, worktrees, node_modules and AI coding app data with Spotlight.

```text
Audit my Mac with `mdfind` to find which code/repo folders, worktrees, and AI coding app folders (Claude, Codex, T3 Code, Cursor, Antigravity, etc., including heavy ones in ~/Library/Application Support) are actively being indexed by Spotlight. Skip hidden dotfiles already at 0, and show me the indexed file counts.

Then exclude the noisy folders via System Settings → Spotlight → Search Privacy (use Computer Use to do it if available; otherwise give me the exact paths to add). Do not rename folders to `.noindex` or use `.metadata_never_index`.

Finally, verify with `mdfind` that all excluded folders drop to 0 indexed files while `/Applications` stays searchable.
```

Source: [@NicolasZu](https://x.com/NicolasZu/status/2131267717785153752) (verified)

<a id="diagnose-optimize-mac-read-only"></a>

### Diagnose why your Mac is slow, read-only, before changing anything

Your Mac feels slow and you want an agent to measure memory, network, browsers, login items, storage and system services, then wait for your approval before touching anything.

```text
Diagnose and optimize my Mac within safe limits for an everyday user.

Start in READ ONLY mode. Do NOT change anything without my explicit approval.

First, tell me my Mac model, chip (Apple Silicon or Intel), RAM and macOS version, and tailor everything to that.

Analyze these 6 areas:

1. HARDWARE AND PERFORMANCE
Memory pressure (memory_pressure, vm_stat), swap usage, CPU and GPU heavy processes, thermal state, SSD health (diskutil info), and on laptops, battery health and cycle count (system_profiler SPPowerDataType).

2. NETWORK
Wi-Fi signal and link speed, responsiveness and bufferbloat (networkQuality), DNS latency, VPN or proxy slowdowns, and apps using bandwidth in the background.

3. SAFARI AND CHROME
Memory use per tab and extension, unused extensions, oversized caches, and helper processes running in the background.

4. LOGIN ITEMS AND BACKGROUND TASKS
Everything in Login Items and "Allow in the Background," plus LaunchAgents and LaunchDaemons. Classify each as keep, review or safe to disable. Tell me which app each one belongs to.

5. STORAGE
Large caches, old iOS backups, Downloads clutter, Time Machine local snapshots (tmutil listlocalsnapshots /) and anything taking unusual space.

6. SYSTEM SERVICES
Spotlight indexing loops, iCloud sync stuck in a loop, kernel_task spikes, and anything restarting over and over in the logs.

STRICT SAFETY RULES:

• Never disable System Integrity Protection, Gatekeeper, FileVault, XProtect or the firewall.
• Never turn off macOS security updates.
• Never delete personal files, photos, Keychain items, cookies or login sessions.
• Never run sudo commands without showing me the exact command and why.
• Confirm I have a recent Time Machine backup before making any change.
• Write down every change so it can be undone, with exact undo steps.
• Benchmark before and after under the same conditions.
• No risky tweaks: no terminal hacks that disable core macOS features.

First, give me a diagnostic report with recommendations sorted into:

1. Low risk changes
2. Changes that need my confirmation
3. Things I should do manually in System Settings

Then STOP and wait for my approval before doing anything.
```

Source: [@cyrilXBT](https://x.com/cyrilXBT/status/2130648932166566133) (verified)

## Agent workflows and retrospectives

<a id="weekly-session-review"></a>

### Review last week's sessions and suggest improvements

Recent coding sessions are available and the user wants to identify ways to improve their workflow.

```text
look at last weeks sessions and suggest improvements
```

Source: [@nateberkopec](https://x.com/nateberkopec/status/2114842635743674790) (verified)

<a id="plan-replayable-logging"></a>

### Plan logging that can replay what the user experienced

You want a program to produce logs good enough to later analyze for broken behavior and user friction.

```text
help me plan comprehensive logging such that we can replay what the user experienced, meaningful internal operations, and visible outcomes
```

Source: [@kunchenguid](https://x.com/kunchenguid/status/2114772499686998221) (verified)

<a id="review-agent-setup"></a>

### Review your agent setup for guardrail gaps

You want a one-off review of your AGENTS.md, skills, hooks, permissions and MCP setup.

```text
Review my entire agent setup: AGENTS.md, CLAUDE.md, skills, commands, subagents, hooks, settings/permissions, and MCP servers. Check for gaps in guardrails and whether it follows current best practices for Fable 5.2.
```

Source: [@chenchengpro](https://x.com/chenchengpro/status/2120040764243894547) (verified)

<a id="claude-code-api-cost-estimate"></a>

### Estimate what your Claude Code usage would cost on the API

The user wants a local, offline-safe report of what their Claude Code sessions over a time frame would have cost at Anthropic's API list prices, with an HTML summary card.

```text
Time frame: 30d

Work out what my Claude Code sessions in this time frame would cost if I had paid for
them on the Claude API at Anthropic's list prices. Use only Python's standard library
and do it in one script you write to a temporary folder. Do not send my logs or any
results anywhere.

1. **Prices.** Fetch `https://platform.claude.com/docs/en/about-claude/pricing.md`
   (the public pricing page, as Markdown). From the "Model pricing" table take, per
   model, the USD per million tokens for: base input, 5-minute cache write, 1-hour
   cache write, cache read and output. From the "Fast mode pricing" section take the
   fast-mode input and output price per model; fast-mode cache prices are the base
   cache prices scaled by fast input divided by base input. Take the web search price
   per 1,000 searches. Never guess or hard-code a rate. If the page cannot be fetched,
   stop and tell me.

2. **Usage.** Read every `*.jsonl` file under `~/.claude/projects/`, recursively, so
   subagent logs under `<project>/<session>/subagents/` count too and belong to their
   parent project. Each line is JSON. Keep lines whose `message.usage` and
   `message.model` are set, skipping the model `<synthetic>`. A reply is written as
   several lines that stream, so its usage is only final on the last one: treat each
   `(message.id, requestId)` pair as one reply and keep each usage field's largest
   value across its lines, not the first line's. Use the first line's `timestamp`
   (ISO, UTC) and keep only replies inside the time frame, counted back from now
   (`all` means everything; a month is 30.44 days).

   Claude Code deletes logs after its cleanup period (30 days by default). If the
   time frame starts before the oldest log, estimate the missing days from
   `~/.claude/stats-cache.json` (what /stats shows): `dailyModelTokens` has tokens
   per day per model, `modelUsage` has each model's split by token type (use it to
   split a day's tokens), `dailyActivity` has sessions per day. /stats adds up every
   log line, so it counts each reply several times. Measure that overcount on the
   full days that have both logs and cache (cache tokens divided by log tokens, all
   types summed) and divide the missing days by it. Never hard-code the ratio. Price
   the estimate's cache writes at the 5-minute rate, so it is a lower bound. If the
   file is missing or no day has both, skip the estimate and say why.

3. **Price each reply** at the rate of the model that wrote it. Map the model id to
   the pricing table by dropping a trailing `[...]`, a leading `claude-`, any
   `anthropic.`/`us.anthropic.` prefix and a date suffix (`claude-haiku-4-5-20251001`
   is Haiku 4.5; old ids like `claude-3-5-haiku` are Haiku 3.5). From `usage`:
   - `input_tokens` at the input rate, `output_tokens` at the output rate,
     `cache_read_input_tokens` at the cache read rate;
   - `cache_creation.ephemeral_5m_input_tokens` and `ephemeral_1h_input_tokens` at the
     5-minute and 1-hour write rates; if both are missing, put all of
     `cache_creation_input_tokens` at the 5-minute rate;
   - `speed == "fast"` means fast-mode rates;
   - `server_tool_use.web_search_requests` at the web search price.
   A model with no list price is left out of the total and listed as unpriced.

4. **Tell me:** the total API cost for the time frame, the number of sessions
   (distinct `sessionId`) and replies, the split by cache reads, cache writes, output,
   fresh input and web searches (tokens and dollars each), cost by model, the top six
   projects (the project is the log's folder name under `~/.claude/projects/`), any
   unpriced models, and the date the prices were fetched. If part of it is the
   estimate, say how much, for which dates, and the overcount you divided by;
   projects and per-day cover the logged days only.

5. **Card.** Write the same figures as one self-contained HTML page to
   `~/api-bill/api-bill-<timeframe>-<date>.html` and give me the path: the total in
   large type, the itemised split as a receipt, bars for cost by model and by
   project, a bar chart of cost per day, and a table of the prices used, and the
   estimate (if any) marked as one. Start the page with `<!doctype html>`,
   `<meta charset="utf-8">` and a viewport meta tag, so symbols such as "·" and "×"
   show correctly when opened locally. Make it readable on a phone and in dark mode. If you can publish Artifacts in this
   session, offer to publish the card as a private page. It shows my project names,
   so never make it public.

Do not compare with my subscription price. This is what the same work would cost on
the API, nothing more.
```

Source: [@ZazaGDev](https://x.com/ZazaGDev/status/2121268144471695462) (verified)

Full prompt (linked from the author's reply): [https://github.com/ZazaGdev/AI-fun/blob/main/api-bill/prompt.md](https://github.com/ZazaGdev/AI-fun/blob/main/api-bill/prompt.md) (verified)

<a id="list-verified-vs-guessed-assumptions"></a>

### List every assumption as verified or guessed before fixing

An agent is about to change code in a codebase it may not fully understand, and you want its guesses surfaced first.

```text
List every assumption you're making about this codebase. Mark each one verified (you read the actual code) or guessed (you inferred it, and say why). Propose your highest confidence surgical fix for each, but don't apply it yet. Stop and wait for my manual review.
```

Source: [@kloss_xyz](https://x.com/kloss_xyz/status/2104088147739242660) (verified)

<a id="audit-wasted-tool-calls"></a>

### Audit your agent history for wasted tool calls and tokens

You want to see which paths in a repo cost your agents the most searching and backtracking.

```text
Look through my Claude Code chat history for this repo in ~/.claude/projects/.

1. Find the files and folders agents visit most often.
2. For each one, count how many tool calls it usually took to get there, and roughly how many tokens that used.
3. Flag the paths where the agent searched, opened the wrong files, or backtracked before finding the right spot.
4. Rank the 5 most wasteful paths by total tokens burned.
5. Suggest the smallest CLAUDE.md edits that would send an agent straight there. Pointers, not paragraphs.

Don't change any files yet. Show me the report first.
```

Source: [@JJEnglert](https://x.com/JJEnglert/status/2102851496626757730) (verified)

<a id="claude-code-token-waste-audit"></a>

### Audit what wastes tokens in your Claude Code setup

Your Claude Code setup burns tokens every turn and you want a measured, approve-first cleanup plan.

```text
## Opus 5.5 token audit

Opus 5.5 is already priced low per token. Find what in this Claude Code setup still wastes tokens on every turn. Goal: the lowest cost per finished task. It must stay as thorough as it is now and keep taking on big tasks. Smaller requests don't count as a win if the task then takes more turns.

### 1. Measure first, change nothing

List everything that loads when a session starts:

- Every CLAUDE.md that loads (global, project, nested) and the files it imports
- Skill listings: every name and description the model sees
- MCP servers: which are connected, and which tools load upfront
- Hooks or scripts that inject text into the conversation
- Settings: model, modelSettings, CLAUDE_CODE_EFFORT_LEVEL, CLAUDE_CODE_SUBAGENT_MODEL

If I paste `/context` or `/usage` output, use those numbers. Otherwise ask once, then count lines and bytes yourself. Read each file in full. Repeated, conflicting and outdated rules are easy to miss in a summary.

### 2. Check the Opus 5.5 settings

**Effort**: report the level Opus 5.5 actually runs at and where it comes from. It starts at medium, and a top-level effortLevel in ~/.claude/settings.json doesn't count for it.
**Checks**: list the test, build and typecheck commands this repo already has. A test run costs one turn. Higher effort adds thinking to every turn.
**Subagents**: for each one, model, effort, and whether it writes code or only reads. With no model line it follows CLAUDE_CODE_SUBAGENT_MODEL, or the main model if that's unset.
**Output**: an output token costs 100x a cache read, and thinking counts as output. Flag rules that make it write more than the task needs.

### 3. Label every instruction line

**Keep**: what it can't work out from the repo, like how this project ships and how I like to work, plus fixes for mistakes it has made in this project.
**Move**: playbooks for one workflow into a skill, so they load only when used.
**Cut**: what it already does by default, and rules that contradict each other.

Keep each CLAUDE.md under ~200 lines.

### 4. Protect the cache

These make the next request re-read the whole session uncached: switching `/model`, turning on fast mode, connecting an MCP server whose tools load upfront, and a skill that pins another model.

- If you need another model's opinion, hand that task to a subagent so the main session keeps its cache.
- Compact between tasks. Start unrelated work with `/clear`.

### 5. Keep long output out of the conversation

- Test runs, builds, logs: return the failures plus the last few lines, and write the full log to a file it can grep. Cutting output at a fixed length can drop the error line it needed.
- Progress notes: keep one short file and overwrite it. If it keeps growing, every later read costs more.

### 6. Off-limits

- Adding "be concise" or "save tokens" to any prompt. An agent told to save tokens can start shying away from big tasks.
- Dropping effort on hard tasks, or changing models halfway through a task, to cut the bill.
- Judging by tokens per request. Measure cost per finished task.

### 7. Report, then wait

1. Baseline: each source, its size, when it loads
2. Changes, biggest saving first: what it saves and how you worked that out, what could get worse, how to reverse it
3. The exact edits to each instruction file, each one tagged Keep, Move or Cut

Back up every file before touching it. Apply nothing until I approve.
```

Source: [@Voxyz_ai](https://x.com/Voxyz_ai/status/2103469567964254587) (verified)

<a id="replace-agent-text-with-code-and-evals"></a>

### Replace agent-facing text with code, then prove what to keep

Your AGENTS.md, skills, or cursor rules have grown and you want to replace prose with enforceable checks, then keep only the text that actually helps.

```text
Audit all unstructured agent-facing text in this repo (AGENTS.md, skills, cursor rules, architecture/spec markdown docs) and replace as much of it as possible with executable code, types, lints, and tests. Then prove empirically what text actually earns its context window.

1. Inventory: list every doc, rule, and skill file, its byte size, and classify each claim into:
   - Restates code or types (delete)
   - Mechanically enforceable (convert into a linter, compiler check, typed API, or test, then delete the prose)
   - Irreducible judgment call (candidate to keep, only if concise)

2. Prune and enforce: move enforceable rules into CI/lints/tests first, delete the dead prose, and shrink root instructions to only what automated checks cannot catch.

3. Run a blinded ablation eval before keeping any remaining instructions/skills:
   - Pick 1 to 2 representative real tasks from this repo with an objective rubric and stress tests.
   - Pre-register a prune rule before running (for example: drop the larger text set unless its median beats the smaller set by at least 2 points).
   - Run 3 fresh isolated replicates per condition on clean commits that differ ONLY in the text under test:
     - A: full current instructions/skills
     - B: domain-only instructions
     - C: minimal root instructions only (0 skills/extra docs)
   - Audit transcripts for leaks (verify which files were actually opened vs just sitting in the system prompt).
   - Grade blinded diffs + built artifacts only (strip branch names, SHAs, and notes) using a separate judge model + automated probe tests.

4. Report the scorecard, which docs/skills were never opened, where extra text hurt or helped, and delete everything that fails the pre-registered prune rule. Turn any recurring failure modes into tests or lints, not new prose.
```

Source: [@poteto](https://x.com/poteto/status/2128595523787431957) (verified)

<a id="lint-rules-from-past-code-critiques"></a>

### Turn your past code critiques into oxlint rules

Agents keep writing the same JS or TS code issues that you already corrected in past sessions.

```text
Analyze my past agent transcripts and find where I critiqued code issues. Create an oxlint plugin for all the issues, then fix and validate them individually.
```

Source: [@aidenybai](https://x.com/aidenybai/status/2128167177929081303) (verified)

<a id="harden-codebase-against-agent-mistakes"></a>

### Audit how to make your codebase harder for agents to break

Agents keep repeating mistakes in your repo and you want a prioritized plan of checks, tests and structure that stop them for good.

```text
Study this entire codebase and determine how we can make it harder for AI agents to introduce mistakes.

1. Codebase architecture

Look for unclear module boundaries, weak type systems, duplicate implementations and legacy code that agents could mistake for the correct way to implement something.

2. Static analysis

Find opportunities to enforce architectural rules, dependency boundaries and coding conventions through automated checks.

3. Testing

Identify behaviors that lack coverage, tests that give false confidence and areas that would benefit from integration, property-based, differential or mutation testing.

4. Formal verification

Identify critical logic that could benefit from model checking, mathematical proofs or explicit contracts. Research tools like TLA+, Lean and Z3 where applicable.

5. Runtime correctness

Find assumptions we could enforce through assertions, invariants, deterministic simulation and runtime verification. Review how we detect failures in production.

6. Feedback loops

Audit CI, build reproducibility, sandboxing and test execution times. Find ways to shorten the time between an agent making a mistake and discovering it.

7. Agent instructions

Review our rules, skills and prompts. Determine which instructions could be enforced programmatically and which genuinely require model judgment. Design evals for the latter.

8. Historical failures

Study previous bugs, regressions and failed implementations. Determine which of the above techniques could have prevented them.

For every recommendation:

- Reference the relevant files
- Explain the problem it solves
- Recommend specific tools or techniques
- Estimate implementation effort
- Define how to verify the improvement

Finish with a prioritized implementation roadmap based on reliability, token efficiency and engineering effort.

Do not change any code until I've reviewed the findings.
```

Source: [@Layton_Gott](https://x.com/Layton_Gott/status/2130120800783266017) (verified)

<a id="review-agent-chat-history"></a>

### Review 30 days of your coding agent chats for habits and mistakes

You want to see what you do well and keep repeating when working with coding agents, and how to rewrite your prompts.

```text
Read 30 days of my local Codex and Claude Code chats. What do I do well? What do I keep repeating? Tell my mistakes apart from agent errors and changes of mind. Show counts, redacted examples and 3 prompt rewrites.
```

Source: [@paolino](https://x.com/paolino/status/2134316944102736369) (verified)

<a id="review-agent-rules-unhobbling-guide"></a>

### Review your CLAUDE.md and skills against Anthropic's unhobbling guide

Your CLAUDE.md, AGENTS.md or skills still carry old rules like "double-check your work" or shouty MUST/CRITICAL emphasis, and you want a quote-by-quote list of what to cut before anything is edited.

```text
Read this guide (https://claude.dev/blog/unhobbling-agent-harnesses/) and review my project's CLAUDE.md, AGENTS.md, skills, and saved prompts. Find three kinds of problems: lines that tell you to check again, like 'double-check your work' or 'verify everything when you're done'; emphasis words like IMPORTANT, MUST, and CRITICAL; and rules that lay out fixed steps or always assign work to a specific sub-agent.

For each issue, quote the original instruction, explain its impact, and suggest the smallest change needed. List any approval rules involving safety, permissions, or destructive actions separately for me to decide. For each rule you keep, add one line on when it applies and why.

Show me the recommendations first. Don't modify anything yet.
```

Source: [@Voxyz_ai](https://x.com/Voxyz_ai/status/2130678867601883355) (verified)

## Product

<a id="customer-feedback-what-to-fix-next"></a>

### What have customers told me? What should I fix next?

You have customer feedback in connected tools (support, email, chat, CRM) and want the agent to surface what to fix next.

```text
what have customers told me? what should I be fixing next?
```

Source: [@bentlegen](https://x.com/bentlegen/status/2124330026023743617) (verified)
