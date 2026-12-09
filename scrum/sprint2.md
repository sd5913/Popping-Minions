# Sprint 2 · Playtest, hand tracking and four-chapter delivery
13–26 November 2026 · Reconstructed from GitHub evidence.

## Sprint Planning

- PB-03–04: Build the modular runner and integrate MediaPipe with a manual fallback.
- PB-09–11: Follow up the camera test, source-access blocker and formative playtest feedback.
- PB-05 and PB-07 were also delivered during this window. Their inclusion in the original sprint planning is unconfirmed.

Sources: [formative review #5](https://github.com/sd5913/Popping-Minions/issues/5), [runner PR #6](https://github.com/sd5913/Popping-Minions/pull/6), [gesture PR #7](https://github.com/sd5913/Popping-Minions/pull/7).

## Sprint Review

- PR #6 delivered the Vite runner. PR #7 added MediaPipe controls and debug indicators. The Cloudflare build and PR previews were deployed.
- Open Wild shipped a separate four-chapter web build on GitHub Pages. The chapter menu and start of Chapter 01 were verified.
- Chapter 01, 02 and 04 source art handoffs were published. Full camera and four-chapter tests remain in PB-04 and PB-06.

Evidence: [Pages deployment](https://github.com/sd5913/Popping-Minions/actions/runs/45778170201), [asset handoffs](../art-assets/).

## Sprint Retrospective

- The formative review records confusion over which build to test. The source dependency for Ruins Run Portal is documented in issue #4.
- Proposed follow-up for team confirmation: state the game build and commit in test notes, gather camera and fallback evidence, and use GitHub reviews for each merge.
- Meeting date, participants and agreed actions await team confirmation.

[Source-access issue #4](https://github.com/sd5913/Popping-Minions/issues/4).


---

# Consolidated Sprint 2 Review

**Project:** The Next Stop — The Open Wild<br>
**Sprint period:** 13–26 November 2026<br>
**Teaching weeks:** Weeks 11–12<br>
**Documentation date:** 9 December 2026<br>
**Record type:** Retrospective sprint consolidation

This section supplements the original Sprint 2 records.

It consolidates technical exploration, development
outcomes, formative evaluation, tutor feedback,
scope adaptations, and subsequent priorities.

It does not reconstruct unrecorded formal Scrum
meetings or original task assignments.

## 1. Sprint Goal

Develop the initial prototype into a more coherent
motion-based gameplay experience.

Investigate browser-based 3D environments, develop
the individual chapters, evaluate interaction
usability, and prepare a development-stage
delivery candidate.

The sprint also aimed to identify technical
limitations before final project integration.

## 2. Product Backlog and Sprint Scope

| Work Item | Related Backlog | Recorded Outcome |
|---|---|---|
| Develop modular runner architecture | PB03 | Implemented and integrated |
| Improve hand-tracking interaction | PB04 | Implemented; further validation required |
| Establish public development build | PB05 | Earlier public build available |
| Develop chapter environments and assets | PB07 | Asset handoffs and development work recorded |
| Conduct real-camera playtesting | PB09 | Formative testing reported; original checklist incomplete |
| Address external gameplay integration | PB10 | Source-access limitation; independent reimplementation reported |
| Respond to formative feedback | PB11 | Design adaptations identified and initiated |
| Prepare delivery candidate | Delivery milestone | Development-stage candidate prepared |

These outcomes describe the available development
evidence rather than original formal sprint commitments.

## 3. Weekly Development Outcomes

| Week | Scheduled Milestone | Main Outcome |
|---|---|---|
| Week 11 | 19 November | Runner and hand-tracking development, technical exploration, first playtest |
| Week 12 | 26 November | Chapter asset handoffs, alternative rendering experiments, second playtest, delivery candidate |

Detailed records:

- [Development Progress](../docs/PROGRESS.md)
- [Weekly Sync](weekly-sync.md)
- [Decision Log](../docs/DECISION_LOG.md)

## 4. Delivered Increment

The sprint produced a more developed browser-based
runner experience and motion-interaction foundation.

Recorded development outcomes included:

- Modular gameplay architecture.
- Keyboard and dynamic obstacle interaction.
- Camera-based hand tracking.
- Alternative input and fallback mechanisms.
- Further chapter environment development.
- Chapter 01 and Chapter 02 Blender asset handoffs.
- Repository and asset organisation.
- Browser deployment infrastructure.
- Two rounds of formative playtesting.

The sprint did not deliver the final integrated
public release.

The development candidate still contained unresolved
visual, interaction, performance, and integration
limitations.

## 5. Technical Exploration

### 5.1 Blender-to-Three.js Integration

The team investigated using Blender to create
detailed environments and Three.js to render
interactive browser-based gameplay.

The intended approach combined authored visual
environments with real-time movement and interaction.

During implementation, the team encountered:

- Differences in model scale and positioning.
- Camera perspective inconsistencies.
- Material and texture discrepancies.
- Differences between rendering environments.
- Complex scene geometry.
- Increased rendering demands.
- Noticeable lag during camera-enabled gameplay.

The experiments demonstrated that visual quality
in Blender did not automatically transfer to
a browser-based interactive environment.

### 5.2 Direct Three.js Environment Construction

The team explored reconstructing environments
using basic Three.js geometry.

This approach provided greater control over
spatial structure and browser implementation.

However, the initial visual results did not
consistently meet the intended artistic direction.

The team therefore continued investigating
alternative environment-production methods.

### 5.3 Layered Rendering Experiment

Yichen Huang investigated an alternative approach
for the Chapter 04 river environment.

The proposed approach separated visual content
into layers, including:

- The boat.
- Foreground environmental elements.
- Near mountains.
- Intermediate mountains.
- Distant scenery.

The layers could support a perception of movement
and depth without requiring every visual element
to be rendered as complex 3D geometry.

The approach was explored as a possible response
to visual consistency and performance limitations.

Following tutor feedback, it was not selected
as the final general architecture.

### 5.4 External Gameplay Source Limitation

The proposed external gameplay integration
encountered a source-code access limitation.

The team could not assume that a publicly
accessible demonstration provided reusable
or appropriately licensed source code.

According to the team lead's retrospective account,
the team addressed this limitation through
independent reimplementation.

The exact implementation mapping and completion
date remain unverified.

See Issue #4 and Decision D07.

## 6. Formative Playtesting

Two informal formative evaluation rounds were
conducted during this sprint.

| Round | Teaching Week | Participant Sessions | Main Focus |
|---|---|---|---|
| Round 1 | Week 11 | 8 | Core interaction and early usability |
| Round 2 | Week 12 | 6 | Visual refinement, interaction and performance |
| Total | Weeks 11–12 | 14 | Iterative formative evaluation |

These represent participant sessions rather
than a confirmed count of unique individuals.

### 6.1 Round 1 — Initial Usability Evaluation

Round 1 involved four team members and four
external participants.

Reported findings included:

- Chapter 01 gameplay was understandable,
  but visual quality and jump timing required
  further refinement.
- Six participants experienced difficulty
  collecting the bicycle in Chapter 02.
- Chapter 03 basic gameplay was reported
  to work normally.
- Chapter 04 shoulder-based steering was
  insufficiently responsive.

The findings informed clearer interaction
guidance, more forgiving gameplay mechanisms,
and revised motion-control exploration.

### 6.2 Round 2 — Interaction and Visual Evaluation

Round 2 involved six participants.

The exact participant composition was not retained.

Reported findings included:

- Chapter 02 environmental lighting was too dark.
- Chapter 03 recovery provided limited active
  player participation.
- Chapter 04 paddle geometry intersected during
  certain movements.
- Different chapter gestures increased learning
  demands.
- Narrative motivation required clarification.
- Camera-enabled gameplay remained noticeably laggy.

The findings informed further visual refinement,
gesture onboarding, environmental interaction,
and narrative development.

### 6.3 Evaluation Limitations

The tests were informal and formative.

Exact build identifiers, device configurations,
participant-level records, and standardised
questionnaire responses were not consistently retained.

No quantitative frame-rate, recognition accuracy,
or interaction latency benchmarks were recorded
in the available evidence.

The results therefore support qualitative
design iteration rather than controlled
comparative performance claims.

See the detailed [Playtesting Report](../docs/PLAYTESTING.md).

## 7. Team Contributions and Responsibilities

| Team Member | Relevant Sprint Contribution |
|---|---|
| Yichen Huang (Vivien) | Project coordination, technical exploration, motion interaction, Chapter 04 development, alternative rendering experiments |
| Xie Yilin (Shally) | Narrative and level development, Chapter 02 environment, Blender assets and cycling interaction refinement |
| Yan Yan (Amy) | Runner development, hand tracking, Chapter 03 interaction and narrative development |
| Duan Xiaoying (Ember) | Chapter 01 environment, Blender assets, visual and gameplay refinement |

All four members contributed to the broader
development and evaluation process.

These descriptions reflect known development
responsibilities rather than verified original
sprint task assignments.

See [Team Contributions](../docs/CREDITS.md).

## 8. Acceptance Evidence

| Outcome | Evidence | Assessment |
|---|---|---|
| Keyboard and dynamic obstacles | Commit `af6f75a` | Implemented |
| Modular runner integration | PR #6 and commit `e1e1dca` | Integrated |
| Hand-tracking integration | PR #7 and commit `6cde1f2` | Integrated |
| Chapter 02 Blender assets | Commit `722e001` | Asset handoff recorded |
| Chapter 01 Blender assets | Commit `02ce38b` | Asset handoff recorded |
| Chapter organisation | Commit `6f3c87b` | Documented |
| Browser deployment development | Commit `0b659e9` | Infrastructure developed |
| Chapter 04 source references | Commit `494326f` | Documented |
| Scrum and PR checks | Commit `7c699ec` | Repository checks established |
| Art asset index | Commit `d2b5426` | Documented |
| Repository organisation | PR #9 and commit `1dbeb88` | Integrated |
| Delivery candidate documentation | PR #8 | Recorded; PR closed without merge |
| First formative playtest | Retrospective playtesting report | Eight sessions reported |
| Second formative playtest | Retrospective playtesting report | Six sessions reported |
| Real-camera acceptance checklist | Issue #3 | Complete checklist verification not established |
| Browser performance | Formative observations | Further improvement required |
| External gameplay source access | Issue #4 | Original integration limitation documented |

Passing automated checks did not establish
complete real-camera usability or browser
compatibility.

The status of a closed issue or pull request
is not treated as independent proof that all
acceptance criteria were satisfied.

## 9. Sprint Review — Tutor Feedback

### 9.1 Week 11 Oral Feedback

The tutor encouraged the team to inspect
AI-generated implementation details more closely.

The team was encouraged to share relevant
GitHub pull request information for technical
review and development support.

The feedback reinforced the importance of
understanding the generated code rather than
relying only on the appearance of a demonstration.

### 9.2 Written Formative Review

Issue #5 contains written formative feedback
from Giovanni Lion.

The review identified strengths including:

- The fail-forward gameplay concept.
- Alternative progression after mistakes.
- NPC interaction and narrative progression.
- Conventional input fallback.
- Camera lifecycle handling.
- Feedback when hand tracking was unavailable.

The review also identified development priorities:

- Clearly identify the exact development build.
- Conduct real-camera playtesting.
- Strengthen the meaning of alternative routes.
- Investigate dialogue choice behaviour.
- Improve progress documentation.
- Clarify the external gameplay integration status.
- Prioritise a coherent playable experience.

The review identified a potential dialogue-choice
behaviour issue requiring further investigation.

A release-specific regression result for that
issue is not established by the available record.

The written review was based on repository
inspection and did not include a completed
live webcam playthrough.

### 9.3 Week 12 Oral Feedback

The tutor expressed concerns about replacing
the existing 3D environments entirely with
layered two-dimensional images.

The tutor explained that differences between
Blender and browser-based rendering could
produce different visual results.

The team was encouraged to continue investigating
the technical architecture while retaining the
established gameplay direction.

The oral feedback summaries are paraphrased
from the team lead's retrospective account.

See [Decision Log](../docs/DECISION_LOG.md),
decisions D06–D08.

## 10. Scope Adaptations and Design Responses

| Identified Problem | Design Response | Recorded Status |
|---|---|---|
| Chapter 01 jump timing | Refine gesture thresholds and obstacle timing | Further refinement pursued |
| Chapter 01 visual simplicity | Develop richer environmental presentation | Further refinement pursued |
| Chapter 02 bicycle collection difficulty | Introduce optional collection and clearer prompts | Subsequent development reported |
| Chapter 02 dark environment | Refine lighting and visual style | Subsequent development reported |
| Chapter 03 passive recovery | Explore more active crossing and recovery interaction | Carried into Sprint 3 |
| Chapter 04 shoulder recognition | Explore hand-based steering | Subsequent development reported |
| Chapter 04 paddle intersection | Refine boat and paddle geometry | Further refinement required |
| Gesture learning demands | Explore consistent mappings and short tutorials | Carried into Sprint 3 |
| Unclear narrative motivation | Refine introduction and ending | Carried into Sprint 3 |
| Complex environment rendering | Investigate lighter implementation methods | Unresolved at sprint end |
| External source limitation | Independent implementation approach | Exact mapping unverified |

The table records the relationship between
observed problems and subsequent design directions.

It does not imply that every response was
fully implemented before 26 November.

## 11. Risks and Blockers

| Risk or Blocker | Response | Sprint-End Status |
|---|---|---|
| Blender and browser rendering differences | Investigate materials, geometry and camera configuration | Unresolved |
| Complex scene performance | Explore lighter rendering methods | Further investigation required |
| Camera-enabled gameplay lag | Continue interaction and environment optimisation | Unresolved |
| Gesture inconsistency | Explore shared mappings and tutorials | Carried forward |
| External gameplay source unavailable | Investigate independent implementation | Exact completion mapping unverified |
| Multiple development builds | Improve build identification and documentation | Further consolidation required |
| Independently developed chapters | Establish integration priorities | Integration incomplete |
| Cloud-browser WebGL initialisation failure | Recognise environment-specific verification limits | Further device testing required |
| Limited development time | Prioritise core experience and feasible scope | Ongoing |
| Incomplete formal test records | Consolidate available formative evidence | Documentation incomplete |

## 12. Sprint Retrospective

This reflection was prepared retrospectively
on 9 December 2026.

### What Worked Well

- The team continued delivering functional
  development increments despite technical difficulties.
- Hand-tracking development expanded the
  original interaction prototype.
- Chapter ownership supported parallel development.
- Formative playtesting identified concrete
  interaction and visual problems.
- Tutor feedback informed further technical exploration.
- Repository organisation and deployment
  infrastructure improved.

### What Could Have Been Improved

- Representative 3D environments could have
  been tested earlier in the browser.
- Rendering and interaction performance could
  have been measured more systematically.
- Development builds could have been identified
  consistently during playtesting.
- Participant feedback could have been recorded
  using a shared testing template.
- Chapter integration could have been evaluated
  earlier and more frequently.
- AI-generated code could have been inspected
  more systematically before integration.
- Tutor feedback and action ownership could
  have been documented closer to the actual reviews.

### Lessons for the Next Sprint

Visual fidelity alone was insufficient to
establish technical feasibility.

The project needed to balance artistic
presentation, spatial interaction, camera
responsiveness, and remaining development time.

The team needed a practical environment
architecture that could support the complete
interactive experience without excessive
implementation complexity.

## 13. Carryover to Sprint 3

| Follow-up Activity | Relevant Responsibility |
|---|---|
| Investigate lighter environment architecture | Yichen Huang and shared development team |
| Refine Chapter 01 environment and controls | Duan Xiaoying |
| Refine Chapter 02 lighting and cycling | Xie Yilin |
| Develop active Chapter 03 crossing and recovery | Yan Yan |
| Refine Chapter 04 rowing and steering | Yichen Huang |
| Improve prologue and epilogue clarity | Yan Yan |
| Improve gesture onboarding | Shared interaction development |
| Conduct third formative playtest | Shared team responsibility |
| Coordinate final integration | Yichen Huang and Duan Xiaoying |
| Verify final deployment | Repository maintainers |

These are retrospective descriptions of
subsequent priorities and relevant responsibilities.

They are not presented as verified formal
assignments from an original Sprint Planning meeting.

## 14. Supporting Repository Evidence

### Milestone Issues

- [Week 11 — UX testing and feedback](https://github.com/sd5913/Popping-Minions/issues/26)
- [Week 12 — Delivery candidate](https://github.com/sd5913/Popping-Minions/issues/27)

The milestone issues were organised retrospectively.

### Development Issues and Pull Requests

- [Issue #3 — Real-camera testing checklist](https://github.com/sd5913/Popping-Minions/issues/3)
- [Issue #4 — External source limitation](https://github.com/sd5913/Popping-Minions/issues/4)
- [Issue #5 — Written formative review](https://github.com/sd5913/Popping-Minions/issues/5)
- [PR #6 — Runner prototype](https://github.com/sd5913/Popping-Minions/pull/6)
- [PR #7 — Hand-tracking integration](https://github.com/sd5913/Popping-Minions/pull/7)
- [PR #8 — Delivery candidate documentation](https://github.com/sd5913/Popping-Minions/pull/8)
- [PR #9 — Repository organisation](https://github.com/sd5913/Popping-Minions/pull/9)

### Related Documentation

- [Development Progress](../docs/PROGRESS.md)
- [Tutor Feedback and Decision Log](../docs/DECISION_LOG.md)
- [Playtesting Report](../docs/PLAYTESTING.md)
- [Weekly Sync](weekly-sync.md)
- [Sprint 1](sprint1.md)
- [Sprint 3](sprint3.md)
- [Product Backlog](product-backlog.md)
- [Team Roles](roles.md)
- [Project Board](https://github.com/orgs/sd5913/projects/34)

## 15. Evidence Limitations

This consolidated review was prepared after
the original sprint period and assignment deadline.

The original Sprint 2 records have been preserved.

No unrecorded meeting attendance, formal
acceptance decisions, or exact task assignments
have been reconstructed as historical facts.

The two playtesting rounds represent 14
participant sessions, not necessarily
14 unique individuals.

Qualitative participant observations are
distinguished from quantitative performance evidence.

Development-stage builds are distinguished
from the final integrated public release.

Unresolved technical issues and incomplete
validation requirements remain explicitly recorded.

The retrospective documentation does not
change the actual development or delivery dates.
