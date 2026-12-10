# Product Backlog

> **Latest delivery update — 11 December 2026**
>
> The latest integrated browser build contains four playable
> chapters: CH01, CH02, CH03 and CH04, together with the
> prologue and epilogue.
>
> CH02 is now titled **Someone Else's Pace** and is integrated
> as a playable cycling chapter.
>
> The four-chapter build was supplied on 10 December 2026
> and passed 12 local manual acceptance checks on
> 11 December 2026, as reported by the project lead.
>
> Earlier records describing three playable chapters and a
> CH02 narrative transition refer to the 7 December release.
> They are retained as historical development evidence.
>
> This is a post-deadline update. GitHub Pages deployment
> of the latest repository build remains pending.


Priority runs from P0 (submission-critical) through P2 (follow-up). “Done” means the stated criterion has repository evidence. “Verify” means an implementation exists and its stated check remains open. Assign an owner at Sprint Planning.

| ID | Priority | Task | Status | Definition of Done | Evidence |
| --- | --- | --- | --- | --- | --- |
| PB-01 | P0 | Narrative, chapter scope and level direction | Done | The concept states the premise, audience and fail-forward goal. The level document describes the planned environments and interactions. | [Concept](../docs/GAME_CONCEPT.md), [level design](../docs/LEVEL_DESIGN.md) |
| PB-02 | P0 | Prototype lanes, forward motion, jumping and collision | Done | The Canvas prototype supports three lanes, jump and moving obstacles. A collision permits continuation. Each behavior is recorded in the progress log. | [Prototype](../games/prototypes/early-canvas/index.html), [log](../docs/PROGRESS.md) |
| PB-03 | P0 | Modular browser runner | Done | Vite app has a reusable runner and chapter modules, source and lockfile are tracked, and the PR builds successfully. | [PR #6](https://github.com/sd5913/Popping-Minions/pull/6) |
| PB-04 | P1 | MediaPipe hand tracking and input fallback | Verify | Record a browser run that confirms lane changes, open-palm jump and closed-fist interaction. Repeat with camera denied and confirm keyboard fallback. | [PR #7](https://github.com/sd5913/Popping-Minions/pull/7) |
| PB-05 | P0 | Public Open Wild build | Done | Public HTTPS directory shows four selectable chapters, all four GLBs return successfully, and the first chapter can enter the running state. | [Playable build](https://sd5913.github.io/Popping-Minions/), [deployment run](https://github.com/sd5913/Popping-Minions/actions/runs/45778170201) |
| PB-06 | P0 | Full playthrough and submission build selection | Open | Team chooses a public URL and commit. Record one end-to-end run, chapter transitions, restart, controls and major defects. Update README with the agreed primary URL. | [Draft PR #8](https://github.com/sd5913/Popping-Minions/pull/8) |
| PB-07 | P1 | Chapter 01, 02 and 04 Blender handoffs | Done | An editable Blender source and a companion image or render are accessible for each listed chapter; Chapter 04 downloads from Releases. | [Art assets](../art-assets/) |
| PB-08 | P1 | Scene source, runtime assets and credits audit | Open | For each shipped scene, identify its runtime asset, author/source and usage permission; log missing editable files or textures; open each supplied Blender scene with its dependencies. | [Art assets](../art-assets/), [credits](../docs/CREDITS.md) |
| PB-09 | P1 | Real-webcam playtest for the Phase 1 draft | Open | Complete the acceptance checks in issue #3 against draft PR #2 and record the browser and observed input results. | [Issue #3](https://github.com/sd5913/Popping-Minions/issues/3), [draft PR #2](https://github.com/sd5913/Popping-Minions/pull/2) |
| PB-10 | P2 | Ruins Run Portal integration idea | Blocked | Obtain source and permission, agree on the exact mechanics, then test an integrated increment or document the team decision to defer. | [Issue #4](https://github.com/sd5913/Popping-Minions/issues/4) |
| PB-11 | P1 | Formative review follow-up | Open | Record whether testers understand the alternate route and confirm dialogue selection behavior. Close or defer each finding with an explanation. | [Issue #5](https://github.com/sd5913/Popping-Minions/issues/5) |
| PB-12 | P0 | Repository navigation and Scrum evidence | In review | The root README covers play links, setup, roles, technologies and limitations. Each Scrum role has a team-confirmed name, and the sprint review, retro and weekly sync are recorded with evidence. | [Scrum index](README.md), [repository README](../README.md) |
| PB-13 | P0 | Peer review and continuous delivery | In review | The protected branch requires a teammate approval and green CI. A real approved PR merges, with a working Cloudflare preview and the applicable post-merge deployment verified. | [Contributing](../CONTRIBUTING.md), [deployment](../docs/DEPLOYMENT.md) |
| PB-14 | P2 | Face and full-body input exploration | Deferred | If selected in planning, test an implemented input path and its fallback; otherwise record the decision to keep it outside submission scope. | [Known limitations](../README.md#known-limitations) |


---

# Final Backlog Reconciliation

**Project:** The Next Stop — The Open Wild<br>
**Review date:** 9 December 2026<br>
**Final integrated release:** PR #22, 7 December 2026<br>
**Record type:** Retrospective backlog and acceptance review

The original product backlog and item-specific
Definitions of Done are preserved above.

This reconciliation records the latest available
evidence, actual delivery outcomes, and remaining
verification requirements.

It does not retrospectively change the original
acceptance criteria or development dates.

## 1. Status Definitions

| Status | Interpretation |
|---|---|
| Done | The recorded outcome is supported by repository evidence |
| Done — Historical Build | The original milestone relates to an earlier development build |
| Delivered with Limitations | A release exists, but the original scope or verification requirements are not fully satisfied |
| Source Handoff Verified | Editable source locations are confirmed; associated dependencies and renders may require further inspection |
| Verify | Implementation exists, but the stated acceptance checks remain incomplete |
| Verification Pending | The required build-specific validation has not been fully established |
| Partially Completed | Some requirements have been addressed, while others remain open |
| Original Approach Blocked | The original implementation approach encountered a documented blocker |
| In Review | Documentation or acceptance requirements remain under review |
| Core Criteria Verified | Principal workflow requirements are supported by evidence, with residual verification noted |
| Deferred | The item remains outside the selected delivery scope |

A closed issue or merged pull request is not
automatically treated as proof that every
original acceptance criterion was satisfied.

## 2. Final Backlog Status Summary

| ID | Priority | Original Status | Reconciled Status | Principal Evidence |
|---|---|---|---|---|
| PB-01 | P0 | Done | Done | Concept and level design documents |
| PB-02 | P0 | Done | Done | Early Canvas prototype and development log |
| PB-03 | P0 | Done | Done | PR #6 and modular runner source |
| PB-04 | P1 | Verify | Verify | PR #7 and subsequent formative evaluation |
| PB-05 | P0 | Done | Done — Historical Build | Earlier public deployment and development records |
| PB-06 | P0 | Open | Delivered with Limitations | PR #22 and final public deployment |
| PB-07 | P1 | Done | Source Handoff Verified | Repository and GitHub Release Blender assets |
| PB-08 | P1 | Open | Partially Completed | Asset index and credits documentation |
| PB-09 | P1 | Open | Verification Pending | Issue #3, PR #2 and retrospective playtesting |
| PB-10 | P2 | Blocked | Original Approach Blocked | Issue #4 and Decision D07 |
| PB-11 | P1 | Open | Partially Completed | Issue #5, decision log and playtesting |
| PB-12 | P0 | In review | In Review | README, project board and consolidated Scrum records |
| PB-13 | P0 | In review | Core Criteria Verified | Branch protection, PR #22, CI and deployment |
| PB-14 | P2 | Deferred | Deferred | Selected motion-interaction scope |

## 3. Item-by-Item Acceptance Review

### PB-01 — Narrative, Chapter Scope and Level Direction

**Priority:** P0

**Reconciled status:** Done

The project established its narrative premise,
target audience, fail-forward design direction,
chapter environments and planned interactions.

The final narrative follows a student who misses
an examination and enters an unexpected journey.

The experience encourages exploration and
continuation after mistakes rather than
punitive failure.

Evidence:

- [Game Concept](../docs/GAME_CONCEPT.md)
- [Level Design](../docs/LEVEL_DESIGN.md)
- [Development Progress](../docs/PROGRESS.md)
- [Decision Log](../docs/DECISION_LOG.md)

The final playable scope differs from the
original four-playable-chapter intention.
This limitation is recorded under PB-06.

### PB-02 — Prototype Lanes, Forward Motion, Jumping and Collision

**Priority:** P0

**Reconciled status:** Done

The initial Canvas prototype established
three-lane movement, forward progression,
jumping, obstacles and collision feedback.

Development records document alternative
progression and continuation after collisions.

Evidence:

- [Early Canvas Prototype](../games/prototypes/early-canvas/index.html)
- [Development Progress](../docs/PROGRESS.md)
- [Sprint 1 Review](sprint1.md)
- Commits `aaf4f7d`, `213fb1b`, `4e3f271`,
  `f631029` and `3dd224e`.

This status concerns the original prototype
milestone, not complete validation of every
later gameplay implementation.

### PB-03 — Modular Browser Runner

**Priority:** P0

**Reconciled status:** Done

The team developed a modular browser runner
with reusable gameplay systems and chapter
development infrastructure.

The Vite-based development source and
repository build configuration were retained.

Evidence:

- [PR #6](https://github.com/sd5913/Popping-Minions/pull/6)
- [Development Progress](../docs/PROGRESS.md)
- [Sprint 2 Review](sprint2.md)
- Merge commit `e1e1dca`.

This item concerns the modular runner milestone.
The exact source mapping of the final bundled
chapters is a separate verification requirement.

### PB-04 — MediaPipe Hand Tracking and Input Fallback

**Priority:** P1

**Reconciled status:** Verify

Hand-tracking development was integrated,
and subsequent development explored revised
gesture mappings and alternative controls.

Real-camera formative testing was reported
during later development.

Evidence:

- [PR #7](https://github.com/sd5913/Popping-Minions/pull/7)
- [Playtesting Report](../docs/PLAYTESTING.md)
- [Sprint 2 Review](sprint2.md)
- [Sprint 3 Review](sprint3.md)
- Merge commit `6cde1f2`.

Remaining verification:

- Original lane-change acceptance checks.
- Open-palm jump behaviour.
- Closed-fist interaction behaviour.
- Camera-denied keyboard fallback.
- Exact build and browser identification.

The original acceptance criteria are retained.
Later gesture changes do not automatically
establish that the earlier criteria were met.

### PB-05 — Public Open Wild Build

**Priority:** P0

**Reconciled status:** Done — Historical Build

The original backlog records an earlier public
Open Wild deployment as completed.

Subsequent development established additional
public versions and a selected final release.

Evidence:

- [Original Deployment Run](https://github.com/sd5913/Popping-Minions/actions/runs/45778170201)
- [PR #13](https://github.com/sd5913/Popping-Minions/pull/13)
- [Earlier Open Wild Release](https://github.com/sd5913/Popping-Minions/releases/tag/open-wild-v6-chapter4-runner)
- [Deployment Documentation](../docs/DEPLOYMENT.md)

The current public URL now serves the selected
final integrated release.

The original four-selectable-chapter criterion
belongs to the earlier build milestone and
must not be applied as a verified description
of the current release.

The original historical acceptance record
has not been independently replayed during
this retrospective review.

### PB-06 — Full Playthrough and Submission Build Selection

**Priority:** P0

**Reconciled status:** Delivered with Limitations

The selected final release was integrated
under `games/open-wild-final/`.

The release contains:

- Prologue.
- Playable Chapter 01.
- Chapter 02 narrative transition.
- Playable Chapter 03.
- Playable Chapter 04.
- Epilogue.

Local narrative progression and initial
public playback were verified by the team lead.

The final release received peer approval
and successful automated checks.

Evidence:

- [Final Release PR #22](https://github.com/sd5913/Popping-Minions/pull/22)
- [Public Game](https://sd5913.github.io/Popping-Minions/)
- [Deployment Documentation](../docs/DEPLOYMENT.md)
- [Sprint 3 Review](sprint3.md)
- Release commit `2b73e5b`.
- Merge commit `d50d69e`.

Remaining limitations:

- Chapter 02 standalone gameplay was not
  integrated into the final release.
- Comprehensive restart and control regression
  results are not fully documented.
- Cross-browser validation remains incomplete.
- Opening background loading was reported
  to be relatively slow.
- Exact final-build external playtesting
  remains unverified.

The repository URL was submitted through
Canvas on 6 December 2026.

The final integration commit was created
at 02:25 Hong Kong time on 7 December.

The final release was merged at approximately
02:39 Hong Kong time on 7 December.

The original deadline was 6 December at
23:59 Hong Kong time.

The final integrated release was therefore
merged after the original deadline.

### PB-07 — Chapter Blender Source Handoffs

**Priority:** P1

**Reconciled status:** Source Handoff Verified

The repository audit on 9 December confirmed
editable Blender source locations for all
four chapters.

The original PB-07 scope specified Chapters
01, 02 and 04. Chapter 03 source availability
provides additional handoff evidence.

| Chapter | Editable Source | Location |
|---|---|---|
| CH01 | `exam_landscape_final.blend` | Main repository |
| CH02 | `country_lane_uv.blend` | Main repository |
| CH03 | `ClockCity_Long_Avenue.blend` | GitHub Release |
| CH04 | `chapter-04-ink-landscape.blend` | GitHub Release |

Evidence:

- [Chapter 01 Assets](../art-assets/chapter-01-standard-answer-avenue/)
- [Chapter 02 Assets](../art-assets/chapter-02-countryside/)
- [Chapter 03 Source Release](https://github.com/sd5913/Popping-Minions/releases/tag/chapter-03-clock-city-source)
- [Chapter 04 Source Release](https://github.com/sd5913/Popping-Minions/releases/tag/chapter-04-scene-source)
- [Art Asset Index](../art-assets/)

A Chapter 02 texture archive is also recorded
in the repository.

Remaining verification:

- Confirm companion images or renders for
  the original handoff requirements.
- Confirm that each editable scene opens.
- Verify texture and dependency completeness.
- Confirm the relationship between source
  scenes and final runtime assets.

Source-file presence does not establish
successful dependency loading or exact
source-to-runtime correspondence.

### PB-08 — Scene Source, Runtime Assets and Credits Audit

**Priority:** P1

**Reconciled status:** Partially Completed

The repository contains an art asset index,
editable source references, team contribution
records and AI-use disclosures.

Further attribution and source mapping are
required to satisfy the original criteria.

Evidence:

- [Art Asset Index](../art-assets/)
- [Credits](../docs/CREDITS.md)
- [Team Roles](roles.md)

Remaining verification:

- Identify runtime assets for each shipped scene.
- Confirm authorship and original sources.
- Confirm applicable usage permissions.
- Record third-party audio and visual assets.
- Verify editable Blender dependencies.
- Identify missing source files or textures.
- Distinguish original, third-party and
  AI-assisted assets.

The existence of a credits document does not
establish complete asset licensing compliance.

### PB-09 — Real-Webcam Playtest for Phase 1 Draft

**Priority:** P1

**Reconciled status:** Verification Pending

Three rounds of formative testing were
reported during project development.

The retrospective report records 23 cumulative
participant sessions, including team members
and external participants.

Evidence:

- [Issue #3](https://github.com/sd5913/Popping-Minions/issues/3)
- [Draft PR #2](https://github.com/sd5913/Popping-Minions/pull/2)
- [Playtesting Report](../docs/PLAYTESTING.md)

However, the original PB-09 criterion
specifically requires the acceptance checks
in Issue #3 against the Phase 1 draft.

The available records do not establish
complete execution of that exact checklist.

Remaining verification:

- Exact Phase 1 build identifier.
- Browser and operating system.
- Webcam and gesture test conditions.
- Individual acceptance-check results.
- Observed failures and corrective actions.

Later formative tests are valuable evidence
but are not substitutes for an undocumented
build-specific acceptance result.

### PB-10 — Ruins Run Portal Integration Idea

**Priority:** P2

**Reconciled status:** Original Approach Blocked

The original integration proposal encountered
a source-access limitation.

The team could not assume that an accessible
external demonstration provided reusable
or appropriately licensed source code.

According to the team lead's retrospective
account, an independent implementation
approach was subsequently pursued.

Evidence:

- [Issue #4](https://github.com/sd5913/Popping-Minions/issues/4)
- [Decision Log](../docs/DECISION_LOG.md), Decision D07.
- [Sprint 2 Review](sprint2.md)

Remaining verification:

- Exact independently implemented mechanics.
- Corresponding source revision.
- Implementation and integration dates.
- Team confirmation of the original
  integration decision.

The original external-source integration
is not represented as successfully completed.

### PB-11 — Formative Review Follow-up

**Priority:** P1

**Reconciled status:** Partially Completed

The written formative review identified
strengths and several development priorities.

Subsequent development and participant
feedback informed multiple design refinements.

Evidence:

- [Issue #5](https://github.com/sd5913/Popping-Minions/issues/5)
- [Decision Log](../docs/DECISION_LOG.md)
- [Playtesting Report](../docs/PLAYTESTING.md)
- [Sprint 2 Review](sprint2.md)
- [Sprint 3 Review](sprint3.md)

Recorded responses include:

- Clearer build identification.
- Additional formative playtesting.
- More active environmental interaction.
- Revised motion controls.
- Improved narrative guidance.
- Further development documentation.
- Explicit recording of the external
  source-access limitation.

Remaining verification:

- Specific tester understanding of
  alternative-route meaning.
- Dialogue-choice regression behaviour.
- Complete finding-by-finding acceptance.
- Exact final-build validation.

The formative review is not treated as
fully resolved merely because Issue #5
has been closed.

### PB-12 — Repository Navigation and Scrum Evidence

**Priority:** P0

**Reconciled status:** In Review

The repository provides a root README,
project board, progress documentation,
team contribution records and Scrum files.

The retrospective documentation branch
contains consolidated development records,
three playtesting rounds, a decision log,
weekly sync records and three sprint reviews.

Evidence:

- [Repository README](../README.md)
- [Project Board](https://github.com/orgs/sd5913/projects/34)
- [Scrum Index](README.md)
- [Team Roles](roles.md)
- [Weekly Sync](weekly-sync.md)
- [Sprint 1](sprint1.md)
- [Sprint 2](sprint2.md)
- [Sprint 3](sprint3.md)

Remaining verification:

- Team confirmation of formal Scrum roles.
- Final documentation navigation review.
- Review of retrospective factual accuracy.
- Confirmation of permission for
  post-deadline documentation additions.

The retrospective records do not establish
that undocumented formal Scrum meetings
occurred during the original sprint periods.

### PB-13 — Peer Review and Continuous Delivery

**Priority:** P0

**Reconciled status:** Core Criteria Verified

The repository audit on 9 December confirmed
that the main branch is protected.

Verified branch protection settings:

| Setting | Recorded Configuration |
|---|---|
| Main branch protection | Enabled |
| Required approving reviews | One |
| Dismiss stale approvals | Enabled |
| Required status check | Check Game Code |
| Strict status checks | Enabled |
| Administrator enforcement | Enabled |

Final release PR #22 provides evidence
of the peer-review and integration workflow.

| Verification | Recorded Result |
|---|---|
| Pull request state | Merged |
| Review decision | Approved |
| Approving teammate | Emberanna |
| Check Game Code | Success |
| Cloudflare Pages check | Success |
| Post-merge GitHub Pages deployment | Success |
| Initial public playback | Verified by team lead |

Evidence:

- [Final Release PR #22](https://github.com/sd5913/Popping-Minions/pull/22)
- [Team Documentation PR #30](https://github.com/sd5913/Popping-Minions/pull/30)
- [Contributing Guide](../CONTRIBUTING.md)
- [Deployment Documentation](../docs/DEPLOYMENT.md)
- [Repository Actions](https://github.com/sd5913/Popping-Minions/actions)
- [Public Game](https://sd5913.github.io/Popping-Minions/)

The current branch protection configuration
and actual approved merge provide substantial
evidence of collaborative delivery practices.

The configuration was inspected retrospectively
on 9 December. Its exact historical activation
date was not established by this audit.

The successful Cloudflare Pages check does
not independently establish a complete
manual playthrough of its preview deployment.

### PB-14 — Face and Full-Body Input Exploration

**Priority:** P2

**Reconciled status:** Deferred

The project prioritised upper-body and
hand-based motion interaction.

Face and full-body interaction were not
selected as required final delivery features.

The deferred status is retained rather than
classifying unimplemented extensions as
completed development.

Evidence:

- [Decision Log](../docs/DECISION_LOG.md)
- [Sprint 1 Review](sprint1.md)
- [Sprint 3 Review](sprint3.md)
- [Repository README](../README.md)

## 4. Remaining Acceptance and Verification Register

These are outstanding checks or future
improvements identified during reconciliation.

They are not represented as completed
pre-deadline development activities.

| Related Item | Remaining Action | Suggested Responsibility |
|---|---|---|
| PB-04 | Verify gesture and camera-denied fallback behaviour | Interaction developers |
| PB-06 | Record complete final-build regression results | Integration team |
| PB-06 | Confirm Chapter 02 integration decision | Chapter 02 owner and integration team |
| PB-07 | Verify companion renders and Blender dependencies | Chapter owners |
| PB-08 | Complete runtime asset and licensing audit | All chapter owners |
| PB-08 | Establish source-to-build references | Chapter owners and integration team |
| PB-09 | Clarify original Phase 1 acceptance evidence | Interaction developers |
| PB-10 | Confirm independent implementation mapping | Relevant gameplay developers |
| PB-11 | Verify dialogue-choice and alternate-route findings | Relevant gameplay developers |
| PB-12 | Confirm formal Scrum roles | All team members |
| PB-12 | Review documentation accuracy and navigation | Project lead and reviewers |
| PB-13 | Confirm manual Cloudflare preview validation | Repository maintainers |

Suggested responsibilities are prospective
and subject to team confirmation.

## 5. Relationship to the GitHub Project Board

The GitHub Project Board records issue and
pull request workflow states.

This document records item-specific product
acceptance and verification status.

These are related but distinct forms of evidence.

An issue may be closed or marked Done on
the board while a corresponding original
acceptance criterion remains unverified.

The reconciliation therefore does not
automatically change historical issue states
or project board classifications.

[Project Board](https://github.com/orgs/sd5913/projects/34)

## 6. Related Project Evidence

- [Development Progress](../docs/PROGRESS.md)
- [Tutor Feedback and Decision Log](../docs/DECISION_LOG.md)
- [Playtesting Report](../docs/PLAYTESTING.md)
- [Credits](../docs/CREDITS.md)
- [Deployment Documentation](../docs/DEPLOYMENT.md)
- [Weekly Sync](weekly-sync.md)
- [Sprint 1](sprint1.md)
- [Sprint 2](sprint2.md)
- [Sprint 3](sprint3.md)
- [Team Roles](roles.md)
- [Repository README](../README.md)

## 7. Review Limitations

This reconciliation was prepared on
9 December 2026, after the original
assignment deadline.

It combines repository evidence, deployment
records and retrospective team accounts.

Original task descriptions and Definitions
of Done have been preserved.

The review does not establish unrecorded
historical acceptance decisions, formal
meeting attendance, or exact test results.

Source-file availability is distinguished
from complete source dependency validation.

Automated checks are distinguished from
manual gameplay verification.

Historical build milestones are distinguished
from the selected final integrated release.

Outstanding verification requirements
remain explicitly recorded.

---

## Latest Acceptance Reconciliation — 11 December 2026

| Delivery requirement | Latest status |
| --- | --- |
| Four playable chapters | Locally verified |
| CH02 integration | Locally verified |
| Complete narrative progression | Locally verified |
| Camera interaction | Locally verified |
| Keyboard alternatives | Locally verified |
| Manual acceptance testing | 12/12 reported passed |
| Repository deployment | Pending |
| Exact editable source mapping | Pending |

PB-06 is resolved with respect to local CH02 integration.

The earlier acceptance records remain applicable to
their respective historical delivery versions.
