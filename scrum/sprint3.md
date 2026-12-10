# Sprint 3 · Submission readiness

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

27 November–6 December 2026 · Proposed plan for team confirmation.

## Sprint Planning

| Backlog | Proposed goal | Owner |
| --- | --- | --- |
| PB-06 | Pick the submission link, complete a four-chapter run and record outcomes. | Confirm at planning |
| PB-04, PB-09, PB-11 | Verify applicable webcam, keyboard fallback and feedback tasks against the builds named in each issue. | Confirm at planning |
| PB-08 | Verify editable scene sources, runtime assets and credits. | Confirm at planning |
| PB-12–13 | Confirm Scrum roles, capture actual sync and retro notes, peer-review the cleanup PR and verify the next deployment. | Confirm at planning |

## Sprint Review

Record the date, reviewers, commit and demo URL, completed backlog items, test results, and items carried into the submission notes.

## Sprint Retrospective

Record the date, attendees, what helped, one concrete blocker and the next improvement with an owner.


---

# Consolidated Sprint 3 Review

**Project:** The Next Stop — The Open Wild<br>
**Planned sprint period:** 27 November–6 December 2026<br>
**Teaching milestone:** Week 13, 3 December 2026<br>
**Actual final deployment:** 7 December 2026<br>
**Documentation date:** 9 December 2026<br>
**Record type:** Retrospective sprint consolidation

This section supplements the original Sprint 3 records.

It consolidates the final technical direction,
formative evaluation, design refinement, integration,
quality assurance, and delivery outcomes.

Activities completed after the original sprint
period are identified separately.

This document does not reconstruct unrecorded
formal Scrum meetings or acceptance decisions.

## 1. Sprint Goal

Resolve major technical and interaction limitations,
refine the chapter experiences, and prepare a
coherent browser-based game for final delivery.

The principal objectives were:

- Establish a practical environment architecture.
- Improve motion-based interaction.
- Respond to earlier participant feedback.
- Refine narrative guidance and visual presentation.
- Integrate the independently developed chapters.
- Verify the selected final build.
- Provide accessible source and project documentation.
- Establish a public browser deployment.

## 2. Product Backlog and Sprint Scope

| Work Item | Related Backlog | Recorded Outcome |
|---|---|---|
| Refine motion interaction | PB04 | Further developed; comprehensive validation incomplete |
| Maintain public development build | PB05 | Earlier public versions available |
| Select and integrate final build | PB06 | Final integrated release deployed on 7 December |
| Complete chapter development | PB07 | Chapter development recorded; final integration scope reduced |
| Consolidate asset attribution | PB08 | Partial documentation; further verification required |
| Conduct real-camera evaluation | PB09 | Formative testing reported |
| Address formative feedback | PB11 | Multiple design responses reported |
| Improve repository navigation | PB12 | Further documentation and navigation updates |
| Conduct peer review and delivery checks | PB13 | Final release approval and automated checks recorded |
| Expand face and full-body interaction | PB14 | Deferred |

These outcomes summarise available development
evidence rather than original formal sprint commitments.

The backlog status must distinguish implementation,
integration, testing, and final acceptance.

## 3. Technical Pivot

### 3.1 Previous Technical Limitations

The earlier development approach encountered
persistent challenges involving:

- Blender-to-Three.js rendering differences.
- Complex environment geometry.
- Material and camera inconsistencies.
- Browser rendering demands.
- Camera-enabled gameplay lag.
- Time required to reproduce the intended visuals.

The team had also explored a layered-image
approach during Sprint 2.

That approach was not adopted as the final
general architecture.

### 3.2 Week 13 Tutor Feedback

During the final teaching review, the tutor
examined the AI-assisted implementation.

According to the team lead's retrospective account,
the tutor identified differences between the intended
3D environment architecture and the generated result.

Some visual elements were implemented as images
rather than the intended three-dimensional structures.

This reinforced the need to inspect the underlying
implementation rather than relying exclusively on
the visual appearance of generated results.

### 3.3 Revised Hybrid Architecture

Yichen Huang proposed a hybrid environment approach.

The proposed approach combined:

- Three.js geometry for spatial structures.
- Simplified terrain, roads, and environmental forms.
- Detailed two-dimensional visual assets.
- Spatial placement of selected visual elements.
- Real-time movement and motion-based interaction.

The intention was to preserve meaningful spatial
interaction while reducing the production complexity
of detailed environments.

The team adopted this revised development direction.

According to the retrospective account, the tutor
responded positively to the proposal.

### 3.4 Reported Benefits and Limitations

The revised approach supported faster visual
development according to the team lead's account.

Participants in the subsequent formative evaluation
reported smoother gameplay and improved presentation.

However, no controlled performance comparison,
frame-rate benchmark, or recognition-latency
measurement was retained.

The hybrid approach is therefore documented as
a practical design and development decision,
not as a quantitatively proven optimisation.

The exact implementation architecture may differ
between independently developed chapters.

See [Decision Log](../docs/DECISION_LOG.md),
particularly Decision D09.

## 4. Delivered Development Increment

The final teaching-stage development work included:

- Refined chapter environments.
- Revised motion-based controls.
- Improved gesture onboarding.
- More active environmental challenges.
- Narrative introduction and ending refinement.
- Environmental and interaction audio.
- A third formative playtest.
- Preparation for final chapter integration.

The Week 13 development demo and the final
integrated public release are distinct build scopes.

The development demo included independently
developed Chapter 02 gameplay.

The final integrated release contains Chapter 02
as a narrative transition.

## 5. Third Formative Playtest

### 5.1 Participants

The third evaluation round involved nine
participant sessions:

- Four team members.
- Five external participants.

Across all three rounds, the project recorded
23 cumulative participant sessions.

This does not establish that 23 unique
individuals participated.

### 5.2 Reported Outcomes

| Reported Observation | Participant Count |
|---|---|
| Positive overall gameplay experience | 9 of 9 |
| Enjoyed Chapter 03 crossing and branching routes | 6 of 9 |
| Satisfied with revised Chapter 04 interaction | 6 of 9 |
| Considered Chapter 02 cycling improved | 5 of 9 |
| Satisfied with revised Chapter 03 gestures | 5 of 9 |
| Reported improved Chapter 04 interaction effects | 4 of 9 |

These counts are based on the team lead's
retrospective account rather than retained
participant-level questionnaires.

The observations may overlap and should not
be added together as independent categories.

Participants also provided positive qualitative
feedback concerning visual differentiation,
narrative guidance, and the overall experience.

Camera-enabled gameplay was perceived as smoother
than in earlier development-stage evaluations.

### 5.3 Interpretation

The reported feedback suggests that the revised
development direction addressed several previously
identified usability and presentation concerns.

It does not establish statistical significance,
controlled improvement, or validated health outcomes.

The evaluation was informal and formative.

Exact build identifiers and device configurations
were not consistently retained.

The results must not be treated as external
validation of the exact final public release.

See [Playtesting Report](../docs/PLAYTESTING.md),
particularly Round 3.

## 6. Chapter-Level Design Iterations

### 6.1 Chapter 01 — Avenue of Right Answers

Earlier feedback identified visual simplicity
and difficulties with jump timing.

Subsequent development included:

- Environmental visual refinement.
- Adjustment of gesture trigger ranges.
- Refinement of obstacle and jump interaction.
- Continued use of lateral movement and
  vertical jumping mechanisms.

Principal chapter owner: Duan Xiaoying.

### 6.2 Chapter 02 — Beyond the City

Earlier feedback identified difficulties
collecting the bicycle and insufficient
interaction guidance.

Subsequent development included:

- More forgiving bicycle collection.
- Clearer interaction prompts.
- Improved environmental lighting.
- Refined countryside visual presentation.
- More realistic cycling interaction.
- Exploration of gesture consistency with Chapter 04.

Principal chapter owner: Xie Yilin.

The independently developed cycling experience
was included in development-stage evaluation.

Its complete gameplay was not integrated
into the final public release.

### 6.3 Chapter 03 — After the Fall

Earlier feedback identified limited active
participation during recovery from the fall.

Subsequent development included:

- More active platform-crossing interaction.
- Player-controlled recovery and progression.
- Branching environmental routes.
- Additional gesture mechanisms.
- Refined interaction guidance.

Principal chapter owner: Yan Yan.

### 6.4 Chapter 04 — The River Without a Course

Earlier feedback identified insufficient
shoulder-based steering responsiveness
and paddle geometry intersections.

Subsequent development included:

- Replacement of shoulder-based steering
  with hand-based interaction.
- Two-handed paddle-inspired movement.
- Revised boat and paddle geometry.
- Environmental and interaction audio.
- Further environment optimisation.

The reported development-stage gesture mapping
included:

- Both hands level for forward movement.
- Left hand higher and right hand lower
  for leftward steering.
- Right hand higher and left hand lower
  for rightward steering.

Principal chapter owner: Yichen Huang.

The exact gesture implementation of the final
bundled release should be verified against
its corresponding source and runtime behaviour.

### 6.5 Cross-Chapter Gesture Onboarding

Earlier evaluation identified learning demands
caused by different gesture mappings.

Subsequent development explored:

- Short introductory gesture tutorials.
- Demonstration of required actions.
- Camera positioning guidance.
- Keeping hands within the camera frame.
- Selected consistency between chapter controls.

These are reported development-stage refinements.

Their complete implementation across the exact
final release has not been independently verified.

## 7. Narrative Refinement

Earlier participants reported uncertainty
about the player's narrative motivation.

Questions included:

- Why was the character in a hurry?
- Why did the journey involve multiple environments?
- Why were memories or objects collected?
- How did the different chapters relate to
  the overall story?

The team refined the introduction, narrative
guidance, and ending in response to these concerns.

Yan Yan made substantial contributions to
the prologue and epilogue design and development.

The revised narrative aimed to communicate
the character's initial anxiety, unexpected
journey, and eventual reflection.

The project retained its non-punitive design
direction and emphasis on alternative paths.

These represent narrative and experience
design objectives rather than validated
psychological outcomes.

## 8. Team Contributions and Responsibilities

| Team Member | Relevant Sprint Contribution |
|---|---|
| Yichen Huang (Vivien) | Project coordination, hybrid technical proposal, Chapter 04 development, motion interaction, development guidance, final integration, testing and deployment |
| Xie Yilin (Shally) | Narrative and level design, Chapter 02 environment and cycling development |
| Yan Yan (Amy) | Chapter 03 development, gesture interaction, prologue and epilogue refinement |
| Duan Xiaoying (Ember) | Chapter 01 development, visual refinement, project merging and integration, final release peer review |

All four members contributed to the broader
game development and evaluation process.

The final integration and deployment activities
extended beyond the planned sprint period.

These descriptions reflect known contributions
rather than reconstructed formal sprint assignments.

See [Team Contributions](../docs/CREDITS.md)
and [Team Roles](roles.md).

## 9. Planned versus Actual Delivery

| Delivery Area | Intended Scope | Actual Recorded Outcome |
|---|---|---|
| Narrative structure | Prologue, four chapters and epilogue | Six narrative stages represented |
| Chapter 01 | Playable chapter | Integrated into final release |
| Chapter 02 | Playable cycling chapter | Standalone development available; final release uses a narrative transition |
| Chapter 03 | Playable chapter | Integrated into final release |
| Chapter 04 | Playable chapter | Integrated into final release |
| Motion interaction | Camera-based gameplay | Implemented; comprehensive release-specific validation incomplete |
| Gesture onboarding | Clear chapter interaction guidance | Development-stage refinements reported |
| Visual environments | Distinct artistic chapter styles | Developed with revised technical approach |
| Narrative guidance | Coherent introduction and ending | Refined narrative sequences |
| User evaluation | Iterative formative testing | Three rounds and 23 cumulative sessions reported |
| Source-code delivery | Accessible editable development source | Multiple source branches available; exact final build mapping incomplete |
| Automated checks | Working repository verification | Final release checks passed |
| Peer review | Review before final integration | Final release approval recorded |
| Canvas submission | Repository URL by 6 December | Submitted on 6 December |
| Final public deployment | Completed by original deadline | Final integrated release deployed on 7 December |
| Complete asset attribution | Document third-party materials and tools | Further verification required |
| Cross-browser validation | Verify final release across environments | Comprehensive verification incomplete |

The actual delivery scope is recorded without
treating standalone chapter development as
completed final integration.

The precise reason and timing of the Chapter 02
integration decision remain subject to team confirmation.

## 10. Final Integration and Deployment

### 10.1 Standalone Chapter Development

Relevant Chapter 04 development evidence includes:

- `520adfe` — Standalone Chapter 04 game.
- `74400b2` — Standalone Chapter 04 deployment workflow.

Other independently developed chapter source
and development packages remain available
through repository branches.

The exact relationship between every standalone
source revision and the final bundled game
requires further source mapping.

### 10.2 Final Integrated Release

The selected final game was organised under:

`games/open-wild-final/`

The integrated release contains:

1. Prologue.
2. Playable Chapter 01.
3. Chapter 02 narrative transition.
4. Playable Chapter 03.
5. Playable Chapter 04.
6. Epilogue.

The release was integrated through PR #22.

The integration included:

- Final browser game assets.
- Parent narrative and chapter configuration.
- Integrated chapter builds.
- Camera coordination.
- Audio and visual resources.
- Updated repository documentation.
- Updated GitHub Pages deployment workflow.
- Automated checks for the integrated build.

### 10.3 Delivery Timeline

| Date | Recorded Activity |
|---|---|
| 3 December 2026 | Final scheduled teaching review |
| 6 December 2026 | Canvas repository URL submission |
| 7 December 2026 | Final integrated release merge and deployment |
| 9 December 2026 | Team documentation and retrospective evidence consolidation |

The original assignment deadline was
6 December 2026 at 23:59 Hong Kong time.

The repository URL was submitted before
that deadline.

The final integrated release was merged
and deployed after the deadline.

The retrospective documentation does not
alter these dates or establish permission
for post-deadline changes.

## 11. Quality Assurance and Acceptance Evidence

| Verification Area | Available Evidence | Recorded Status |
|---|---|---|
| Local browser playback | Final integration testing | Verified |
| Narrative progression | Local integrated build testing | Verified |
| Required integrated game files | Automated repository checks | Passed |
| Parent JavaScript syntax | Automated code checks | Passed |
| Final release peer review | PR #22 approval | Approved |
| Final release merge | Commit `d50d69e` | Completed on 7 December |
| GitHub Pages deployment | Successful deployment workflow | Completed |
| Initial public browser playback | Team lead's verification | Verified |
| Opening background performance | Team lead's observation | Slow initial loading reported |
| Complete camera regression checklist | Issue #3 and subsequent development | Not fully documented |
| Dialogue-choice regression | Issue #5 | Release-specific verification incomplete |
| Cross-browser compatibility | Available testing records | Not comprehensively verified |
| External testing of exact final release | Available participant records | Not independently established |
| Complete editable source mapping | Repository source and build records | Further verification required |

Automated checks, peer approval, and successful
deployment support the delivery evidence.

They do not establish that every interaction,
browser configuration, or acceptance criterion
was comprehensively tested.

The original Definition of Done and planned
acceptance criteria must be distinguished
from retrospectively assessed outcomes.

## 12. Risks and Scope Management

| Risk or Blocker | Recorded Response | Final Status |
|---|---|---|
| Complex environment production | Adopt hybrid environment direction | Development approach revised |
| Camera-related performance | Refine interaction and environment implementation | Qualitative improvement reported |
| Gesture learning demands | Introduce guidance and selected consistency | Development-stage improvements reported |
| Narrative uncertainty | Refine prologue, epilogue and guidance | Narrative refinement recorded |
| Independent chapter integration | Select and integrate final release | Three playable chapters integrated |
| Chapter 02 integration | Retain narrative transition in final build | Standalone gameplay not integrated |
| Multiple development builds | Establish final release directory and public URL | Final release identified |
| Delivery schedule | Submit repository URL and continue integration | Final integrated deployment occurred after deadline |
| Asset licensing and attribution | Maintain credits documentation | Further verification required |
| Editable source completeness | Preserve development branches | Exact final source mapping incomplete |
| Browser compatibility | Conduct local and initial online checks | Broader regression testing outstanding |

The team adapted the technical approach and
final delivery scope in response to development
constraints.

Unresolved limitations remain visible rather
than being classified as completed work.

## 13. Sprint Review — Final Outcome

The final integrated release demonstrates
the central narrative and interactive gameplay
direction through three playable chapters,
a Chapter 02 transition, and narrative sequences.

The project established a public browser-based
experience with motion interaction and distinct
visual environments.

The available evidence also records:

- Early prototype development.
- Multiple technical experiments.
- Tutor-informed design decisions.
- Three rounds of formative evaluation.
- Individual chapter development.
- Shared repository collaboration.
- Automated checks.
- Peer review.
- Final public deployment.

The project did not fully achieve every
originally intended delivery requirement.

In particular, Chapter 02 was not integrated
as a playable chapter, and final deployment
occurred after the original deadline.

The project outcome should therefore be
evaluated against both its demonstrated
achievements and its documented limitations.

## 14. Sprint Retrospective

This reflection was prepared retrospectively
on 9 December 2026.

### What Worked Well

- The team retained a coherent narrative
  and non-punitive design direction.
- Distinct chapter ownership supported
  parallel development.
- Formative feedback informed concrete
  interaction and narrative refinements.
- The team adapted its technical approach
  when earlier solutions proved difficult.
- The hybrid environment direction supported
  practical visual development.
- Shared repository workflows supported
  collaboration and integration.
- The final release received peer review
  and passed automated checks.
- A public browser deployment was established.

### What Could Have Been Improved

- Representative browser performance tests
  could have been conducted earlier.
- Chapter integration could have started earlier.
- A shared chapter integration contract could
  have been established and tested sooner.
- More time could have been reserved for
  final regression testing.
- Exact source revisions could have been
  recorded for every delivered chapter build.
- Participant feedback could have been
  captured using a consistent testing template.
- Performance improvements could have been
  measured using repeatable benchmarks.
- Asset attribution could have been maintained
  continuously during development.
- Formal acceptance criteria and task ownership
  could have been documented more consistently.
- Final integration and deployment could have
  been completed before the assignment deadline.

### Lessons for Future Projects

The team should validate the most technically
demanding interaction and environment early.

Independent chapter development should use
shared integration requirements and frequent
combined-build testing.

AI-assisted implementation should be reviewed
against explicit technical requirements.

Visual appearance alone should not be treated
as evidence of correct architecture.

Future projects should maintain a clear mapping
between source revisions, tested builds,
deployment versions, and participant feedback.

A dedicated delivery buffer should be reserved
for integration, regression testing, attribution,
and deployment verification.

## 15. Remaining Actions and Future Improvements

These are outstanding verification tasks or
future improvement opportunities.

They are not represented as completed
pre-deadline sprint activities.

| Action | Suggested Responsibility | Status |
|---|---|---|
| Confirm final Chapter 01 editable source | Duan Xiaoying | Pending verification |
| Confirm source-to-build mapping for other chapters | Relevant chapter owners | Pending verification |
| Clarify Chapter 02 integration decision | Xie Yilin and integration team | Pending confirmation |
| Complete final release camera regression testing | Shared interaction development | Not fully verified |
| Verify dialogue-choice behaviour | Relevant gameplay developers | Pending verification |
| Conduct cross-browser regression testing | Shared team responsibility | Not comprehensively verified |
| Improve opening background loading | Integration team | Future improvement |
| Complete third-party asset attribution | All chapter owners | Pending verification |
| Review repository security and privacy | Repository maintainers | Pending verification |
| Confirm formal Scrum role assignments | All team members | Pending confirmation |
| Confirm permission for retrospective documentation | Yichen Huang | Pending confirmation |

Suggested responsibilities remain subject
to team confirmation.

## 16. Supporting Repository Evidence

### Milestone Issues

- [Week 13 — Final deployment and polish](https://github.com/sd5913/Popping-Minions/issues/28)
- [Final delivery — Canvas submission](https://github.com/sd5913/Popping-Minions/issues/29)

These milestone issues were organised retrospectively.

### Development and Release Evidence

- `241ec89` — Open Wild development build.
- `bf1a192` — Open Wild v6 publication.
- `1866981` — Chapter 04 runner deployment.
- `3139841` — Public game homepage link.
- `74b3248` — Chapter 01 sunrise refinement.
- `520adfe` — Standalone Chapter 04 development.
- `74400b2` — Standalone Chapter 04 deployment workflow.
- `2b73e5b` — Final integrated release.
- `d50d69e` — Final release merge.

### Pull Requests

- [PR #13 — Open Wild v6](https://github.com/sd5913/Popping-Minions/pull/13)
- [PR #15 — Chapter 01 refinement](https://github.com/sd5913/Popping-Minions/pull/15)
- [PR #22 — Final integrated release](https://github.com/sd5913/Popping-Minions/pull/22)
- [PR #30 — Post-delivery team documentation](https://github.com/sd5913/Popping-Minions/pull/30)

### Development Source References

- [Chapter 02 standalone development](https://github.com/sd5913/Popping-Minions/tree/codex/ch02-countryside-standalone)
- [Chapter 03 voiced development](https://github.com/sd5913/Popping-Minions/tree/feat/chapter-03-voiced-v10)
- [Chapter 04 standalone development](https://github.com/sd5913/Popping-Minions/tree/feat/ch04-river-standalone)

These references identify relevant development
source locations rather than verified exact
source revisions for every final bundled build.

### Related Documentation

- [Development Progress](../docs/PROGRESS.md)
- [Tutor Feedback and Decision Log](../docs/DECISION_LOG.md)
- [Playtesting Report](../docs/PLAYTESTING.md)
- [Deployment Documentation](../docs/DEPLOYMENT.md)
- [Team Contributions and Credits](../docs/CREDITS.md)
- [Weekly Sync](weekly-sync.md)
- [Sprint 1](sprint1.md)
- [Sprint 2](sprint2.md)
- [Product Backlog](product-backlog.md)
- [Team Roles](roles.md)
- [Project Board](https://github.com/orgs/sd5913/projects/34)
- [Public Game](https://sd5913.github.io/Popping-Minions/)

## 17. Evidence Limitations

This consolidated review was prepared after
the original sprint period and assignment deadline.

The original Sprint 3 records have been preserved.

The review distinguishes:

- Planned scope from actual delivery.
- Development-stage demos from the final release.
- Standalone chapter development from integration.
- Participant observations from quantitative evidence.
- Automated checks from complete gameplay validation.
- Known contributions from formal task assignments.
- On-time repository URL submission from later deployment.

No unrecorded formal meeting attendance,
acceptance decision, or exact task assignment
has been reconstructed as a historical fact.

The retrospective documentation does not
change the actual submission or deployment dates.

Outstanding source, attribution, testing,
and documentation limitations remain explicit.

---

## Post-Sprint Delivery Update — 10–11 December 2026

Following the earlier three-chapter delivery, the team
supplied an updated four-chapter browser build.

CH02 — Someone Else's Pace is now playable within the
complete narrative sequence.

The project lead completed local integration and reported
12/12 successful manual acceptance checks.

This is a supplementary post-deadline delivery update,
not a revision of the original sprint completion dates.
