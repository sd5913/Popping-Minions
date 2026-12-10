# Weekly sync and project evidence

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


These dated notes are drawn from project activity. Actual sync dates, participants and team decisions should be recorded when confirmed.

| Date | Progress or blocker | Next check | Source |
| --- | --- | --- | --- |
| 5 Nov | Concept and first playable movement took shape. Obstacles, jumping and a fail-forward route were documented in the progress log. | Verify the intended controls through a whole chapter. | [Progress log](../docs/PROGRESS.md) |
| 12 Nov | Phase 1 PR opened for Chapter 01. Ruins Run integration needed source and permission. | Track gesture tests and source access separately. | [PR #2](https://github.com/sd5913/Popping-Minions/pull/2), [issues #3](https://github.com/sd5913/Popping-Minions/issues/3) and [#4](https://github.com/sd5913/Popping-Minions/issues/4) |
| 19 Nov | Hand-tracking changes merged and deployed. | Record real-camera and fallback test results with build and device. | [PR #7](https://github.com/sd5913/Popping-Minions/pull/7) |
| 26 Nov | Open Wild four-chapter site and art sources were available. The two build links needed clearer labeling. | Confirm the primary submission build and test all four chapters. | [Pages run](https://github.com/sd5913/Popping-Minions/actions/runs/45778170201), [candidate PR #8](https://github.com/sd5913/Popping-Minions/pull/8) |

## Five-minute sync format

Add one entry per actual meeting with date, participants, progress since last sync, current blocker, decisions, and next action with an owner. Link to the relevant PR, issue or backlog item.


---

# Consolidated Weekly Sync and Action Register

**Project:** The Next Stop — The Open Wild<br>
**Documentation date:** 9 December 2026<br>
**Period:** Teaching Weeks 08–13 and final delivery<br>
**Record type:** Retrospective project management record

## Record Scope

This section supplements the original weekly records.

It consolidates development outcomes, tutor feedback,
playtesting findings, blockers, adaptations, and subsequent
development goals.

The scheduled teaching dates are used as milestone references.

These entries are not presented as contemporaneous meeting
minutes. Exact meeting attendance, timestamps, and original
action assignments were not consistently retained.

The contribution and ownership references below describe
known development responsibilities. They do not establish
that every task was formally assigned during a specific meeting.

Detailed supporting records:

- [Development Progress](../docs/PROGRESS.md)
- [Tutor Feedback and Decision Log](../docs/DECISION_LOG.md)
- [Playtesting Report](../docs/PLAYTESTING.md)
- [Team Contributions](../docs/CREDITS.md)
- [Project Board](https://github.com/orgs/sd5913/projects/34)

---

## Week 08 — Project Initiation

**Scheduled milestone:** 29 October 2026

### Weekly Goal

Select a feasible project concept and establish the
initial interaction and development direction.

### Delivered Increment

- Three alternative concepts explored.
- Initial project direction selected.
- Shared repository established.
- Preliminary gameplay and input methods discussed.

The delivered increment was a concept-level outcome,
rather than a complete playable prototype.

### Tutor and Teaching Assistant Feedback

The teaching assistant supported the selected concept
and suggested introducing obstacles, rewards, and
consequences while preserving a positive experience.

The tutor encouraged exploration of body movement
and sound-based interaction.

### Testing and Evidence

Concept feasibility was discussed with teaching staff.

No formal participant playtest was recorded.

Repository evidence: `89541ac`.

### Blockers and Questions

- Which input method would be most appropriate?
- How could the project remain achievable within
  the available development period?
- How could physical movement support the narrative?

### Adaptation

The team selected one project concept and prioritised
early interaction prototyping.

Related decisions: D01 and D02.

### Subsequent Actions and Responsibilities

| Action | Relevant Responsibility | Subsequent Outcome |
|---|---|---|
| Establish initial playable prototype | Yichen Huang — gameplay development | Initial Canvas prototype recorded |
| Develop narrative and gameplay direction | Shared team responsibility | Further developed in Weeks 09–10 |
| Establish shared repository | Yan Yan — initial repository contribution | Repository established |
| Explore alternative input methods | Shared interaction development | Motion interaction prioritised |

[Week 08 milestone](https://github.com/sd5913/Popping-Minions/issues/23)

---

## Week 09 — First Working Interaction

**Scheduled milestone:** 5 November 2026

### Weekly Goal

Produce a working prototype and establish the
core gameplay mechanisms.

### Delivered Increment

A playable HTML5 Canvas prototype containing:

- Forward movement.
- Three-lane navigation.
- Obstacles and collision feedback.
- Jumping.
- Alternative routes.
- Initial automated code checks.

### Tutor Feedback

The tutor responded positively to the initial
gameplay prototype and encouraged further
development of the interaction direction.

### Testing and Evidence

Local functional checks were conducted.

Automated repository checks were established.

Real-camera interaction reliability was not yet
established by these checks.

Key commits:

- `aaf4f7d` — First playable prototype.
- `213fb1b` — Obstacle development.
- `f631029` — Alternative route mechanism.
- `3dd224e` — Jumping.
- `dff36d2` — Automated checks.

### Blockers and Questions

- Sound-based running and jumping control was not
  selected after initial exploration.
- The environment remained visually simple.
- More developed motion controls were required.

### Adaptation

The team prioritised camera-based body movement
while retaining conventional input as a fallback.

Related decision: D03.

### Subsequent Actions and Responsibilities

| Action | Relevant Responsibility | Subsequent Outcome |
|---|---|---|
| Refine core gameplay | Yichen Huang — gameplay design and development | Further prototype development |
| Develop narrative structure | Shared narrative team | Chapter framework established |
| Explore camera interaction | Yichen Huang and Yan Yan — interaction development | Subsequent motion-control development |
| Develop visual direction | Shared visual development | Distinct chapter environments planned |

[Week 09 milestone](https://github.com/sd5913/Popping-Minions/issues/24)

---

## Week 10 — Core Experience and Chapter Planning

**Scheduled milestone:** 12 November 2026

### Weekly Goal

Establish a coherent narrative, define chapter
responsibilities, and investigate spatial interaction.

### Delivered Increment

- Main narrative direction established.
- Four principal chapter experiences defined.
- Chapter ownership established.
- NPC dialogue and obstacle interaction developed.
- Three-dimensional environment direction explored.

### Tutor Feedback

The tutor supported the narrative and movement-based
interaction concept.

The team discussed using Three.js to create more
convincing spatial depth and environmental movement.

### Testing and Evidence

Development-stage functional checks continued.

No formal external participant round is recorded
for this week.

Supporting records:

- `5ef5b34` — NPC dialogue and interaction development.
- [PR #2 — Chapter interaction prototype](https://github.com/sd5913/Popping-Minions/pull/2).
- [Issue #4 — External source limitation](https://github.com/sd5913/Popping-Minions/issues/4).

### Blockers and Questions

- The original 2D prototype provided limited spatial depth.
- Browser-based 3D implementation remained uncertain.
- Direct integration of an external gameplay reference
  was blocked by unavailable source code.

### Adaptation

The team established distinct chapter experiences
within a shared narrative framework and explored
Three.js as a technical foundation.

Related decisions: D04 and D05.

### Subsequent Actions and Responsibilities

| Action | Relevant Responsibility |
|---|---|
| Develop Chapter 01 | Duan Xiaoying |
| Develop Chapter 02 | Xie Yilin |
| Develop Chapter 03 | Yan Yan |
| Develop Chapter 04 | Yichen Huang |
| Coordinate narrative and interaction consistency | Shared team responsibility |
| Investigate technical architecture | Shared development responsibility |

[Week 10 milestone](https://github.com/sd5913/Popping-Minions/issues/25)

---

## Week 11 — Formative Review and First Playtest

**Scheduled milestone:** 19 November 2026

### Weekly Goal

Improve motion interaction, investigate 3D integration,
and identify usability problems through formative testing.

### Delivered Increment

- More developed runner gameplay.
- Hand-tracking integration.
- Early chapter environment development.
- Blender-to-Three.js technical exploration.
- First formative playtest.

### Tutor Feedback

The tutor encouraged inspection of AI-assisted
implementation details and requested relevant
pull request information.

The written formative review in Issue #5 identified
strengths in fail-forward gameplay, narrative interaction,
fallback controls, and camera handling.

It also recommended real-camera testing, clearer build
identification, stronger alternative-route meaning,
dialogue behaviour investigation, and improved
progress documentation.

The written review did not include a completed
live webcam playthrough.

### Testing and Evidence

Round 1 involved eight participants:

- Four team members.
- Four external participants.

Main findings:

- Chapter 01 visual quality and jumping needed refinement.
- Six participants had difficulty collecting the bicycle.
- Chapter 03 basic gameplay was reported to work normally.
- Chapter 04 shoulder-based steering lacked responsiveness.

Supporting records:

- [PR #6 — Runner prototype](https://github.com/sd5913/Popping-Minions/pull/6).
- [PR #7 — Hand-tracking integration](https://github.com/sd5913/Popping-Minions/pull/7).
- [Issue #3 — Real-camera testing checklist](https://github.com/sd5913/Popping-Minions/issues/3).
- [Issue #5 — Formative review](https://github.com/sd5913/Popping-Minions/issues/5).

### Blockers and Questions

- Model scale and positioning differences.
- Camera alignment problems.
- Missing or inconsistent materials.
- Browser rendering limitations.
- Camera-enabled gameplay lag.
- External gameplay source availability.

### Adaptation

The team continued investigating 3D environments
while retaining the established gameplay direction.

The external gameplay was independently reimplemented
according to the team lead's retrospective account.

The exact implementation mapping remains unverified.

Related decisions: D06 and D07.

### Subsequent Actions and Responsibilities

| Action | Relevant Responsibility | Subsequent Development |
|---|---|---|
| Refine jump timing and visual presentation | Duan Xiaoying and relevant gameplay developers | Chapter 01 refinement |
| Improve bicycle collection guidance | Xie Yilin | Optional collection and prompts |
| Continue environmental challenge development | Yan Yan | Further Chapter 03 interaction |
| Replace unreliable shoulder-based steering | Yichen Huang | Hand-based rowing exploration |
| Investigate rendering performance | Shared development responsibility | Alternative technical approaches |
| Continue camera testing | Shared team responsibility | Further formative playtesting |

[Week 11 milestone](https://github.com/sd5913/Popping-Minions/issues/26)

---

## Week 12 — Delivery Candidate and Second Playtest

**Scheduled milestone:** 26 November 2026

### Weekly Goal

Prepare more developed chapter environments and
investigate solutions to visual and performance issues.

### Delivered Increment

- Additional chapter assets and development builds.
- Chapter 01 and Chapter 02 Blender asset handoffs.
- Repository and asset organisation.
- Browser deployment infrastructure.
- Layered-image rendering experiment.
- Second formative playtest.

The delivery candidate was a development-stage build,
not the final integrated public release.

### Tutor Feedback

The tutor expressed concerns about replacing the
existing 3D environments entirely with layered images.

The tutor explained differences between Blender
and browser-based rendering approaches.

The team was encouraged to continue investigating
the environmental architecture.

### Testing and Evidence

Round 2 involved six participants.

The exact participant composition was not retained.

Main findings:

- Chapter 02 environmental presentation was too dark.
- Chapter 03 recovery involved limited active participation.
- Chapter 04 paddle geometry intersected during movement.
- Different gestures increased learning demands.
- Narrative motivation required clarification.
- Camera-enabled gameplay remained noticeably laggy.

A cloud-browser review encountered WebGL initialisation
problems, limiting gameplay verification in that environment.

Supporting records:

- `722e001` — Chapter 02 Blender asset handoff.
- `02ce38b` — Chapter 01 Blender asset handoff.
- [PR #8 — Delivery candidate](https://github.com/sd5913/Popping-Minions/pull/8).
- [PR #9 — Repository organisation](https://github.com/sd5913/Popping-Minions/pull/9).

### Blockers and Questions

- How could visual detail be preserved without
  excessive rendering complexity?
- How could camera responsiveness be improved?
- How could different chapter controls remain
  understandable to first-time players?

### Adaptation

The team did not adopt a fully layered 2D architecture
as its final general solution.

The experiment informed further exploration of
lighter environment implementations.

Related decision: D08.

### Subsequent Actions and Responsibilities

| Action | Relevant Responsibility |
|---|---|
| Refine Chapter 01 visuals and interaction | Duan Xiaoying |
| Improve Chapter 02 lighting and cycling | Xie Yilin |
| Introduce more active Chapter 03 challenges | Yan Yan |
| Refine paddle geometry and rowing controls | Yichen Huang |
| Improve prologue and epilogue clarity | Yan Yan |
| Explore lighter environment architecture | Yichen Huang and shared development team |
| Improve gesture guidance and consistency | Shared interaction development |

[Week 12 milestone](https://github.com/sd5913/Popping-Minions/issues/27)

---

## Week 13 — Technical Pivot and Final Refinement

**Scheduled milestone:** 3 December 2026

### Weekly Goal

Resolve major technical limitations and prepare
the chapter experiences for final integration.

### Delivered Increment

- Revised hybrid 2D/3D development approach.
- Improved chapter visuals.
- Refined gesture interactions.
- Short gesture tutorials and camera guidance.
- More active environmental challenges.
- Refined prologue and epilogue.
- Third formative playtest.

### Tutor Feedback

The tutor examined the AI-assisted implementation
and identified differences between the intended
3D architecture and the generated result.

Yichen Huang proposed combining basic Three.js
spatial structures with selected detailed 2D assets.

According to the retrospective account, the tutor
responded positively to this revised direction.

### Testing and Evidence

Round 3 involved nine participants:

- Four team members.
- Five external participants.

All nine expressed positive overall feedback.

Participants reported improvements in visual quality,
interaction responsiveness, narrative clarity,
and overall gameplay experience.

Camera-enabled gameplay was perceived as smoother.

No formal performance benchmarks were retained.

The tested development demo included Chapter 02
gameplay and was not identical to the final public release.

Supporting records:

- `bf1a192` — Open Wild v6 publication.
- `74b3248` — Chapter 01 scene refinement.
- [PR #13 — Development release](https://github.com/sd5913/Popping-Minions/pull/13).
- [PR #15 — Chapter 01 refinement](https://github.com/sd5913/Popping-Minions/pull/15).

### Blockers and Questions

- Independently developed chapters required integration.
- The exact final release scope needed confirmation.
- Release-specific regression testing remained outstanding.
- Development time was limited.

### Adaptation

The team adopted the hybrid environment approach
and incorporated earlier participant feedback.

Related decision: D09.

### Subsequent Actions and Responsibilities

| Action | Relevant Responsibility |
|---|---|
| Complete Chapter 01 development | Duan Xiaoying |
| Complete standalone Chapter 02 development | Xie Yilin |
| Complete Chapter 03 and narrative sequences | Yan Yan |
| Complete Chapter 04 development | Yichen Huang |
| Coordinate final game integration | Yichen Huang and Duan Xiaoying |
| Conduct final build checks | Shared team responsibility |
| Prepare repository and deployment | Yichen Huang |

[Week 13 milestone](https://github.com/sd5913/Popping-Minions/issues/28)

---

## Final Delivery — Integration and Deployment

**Actual dates:** 6–7 December 2026

### Delivered Increment

The final integrated browser game was prepared,
reviewed, merged, and deployed.

The release contains a prologue, three playable
chapters, a Chapter 02 narrative transition,
and an epilogue.

### Verification

- Local browser playback verified.
- Narrative progression checked.
- Automated code checks passed.
- Final release received peer approval.
- GitHub Pages deployment completed.
- Initial online playback verified.

### Remaining Limitations

- Chapter 02 standalone gameplay was not integrated.
- The exact reason for its integration limitation
  requires further team confirmation.
- The opening background image loaded relatively slowly.
- Comprehensive cross-browser regression testing
  remains unverified.
- External playtesting of the exact final public
  release remains unverified.

### Delivery Responsibilities

| Activity | Relevant Contribution |
|---|---|
| Final integration and repository coordination | Yichen Huang |
| Project merging and integration | Duan Xiaoying |
| Final release peer review | Duan Xiaoying |
| Chapter development | All four members |
| Deployment and delivery documentation | Yichen Huang |

### Delivery Evidence

- [PR #22 — Final integrated release](https://github.com/sd5913/Popping-Minions/pull/22).
- `2b73e5b` — Final release commit.
- `d50d69e` — Final release merge.
- [Final delivery milestone](https://github.com/sd5913/Popping-Minions/issues/29).
- [Public game](https://sd5913.github.io/Popping-Minions/).

### Date Clarification

The repository URL was submitted through Canvas
on 6 December 2026.

The final integrated public release was merged
and deployed on 7 December 2026, after the
original assignment deadline.

Related decision: D10.

---

## Post-Delivery Documentation

**Actual date:** 9 December 2026

The team lead consolidated existing development
evidence and retrospective project records.

Documentation work includes:

- Team contributions and project access.
- Project Board navigation.
- Playtesting and design iteration records.
- Tutor feedback and decision records.
- Weekly development progress.
- Weekly action and responsibility records.

Supporting commits:

- `d6ea628` — Team documentation merge.
- `fa55adb` — Playtesting report.
- `eb51c80` — Decision log.
- `390c7cb` — Consolidated weekly progress.

These retrospective documentation additions
were prepared after the original assignment deadline.

---

## Remaining Action Register

The following items are outstanding verification
or future improvement activities, not completed
pre-deadline tasks.

The suggested follow-up owners are based on
existing project responsibilities and remain
subject to team confirmation.

| Action | Suggested Follow-up Owner | Status |
|---|---|---|
| Confirm final Chapter 01 editable source mapping | Duan Xiaoying | Pending verification |
| Confirm Chapter 02 final integration decision | Xie Yilin and integration team | Pending confirmation |
| Consolidate third-party asset attribution | All chapter owners | Pending verification |
| Verify release-specific browser compatibility | Shared team responsibility | Not fully verified |
| Review opening image loading performance | Integration team | Improvement opportunity |
| Confirm formal Scrum role assignments | All team members | Pending confirmation |
| Complete repository security and privacy review | Repository maintainers | Pending verification |
| Confirm permission for post-deadline documentation | Yichen Huang | Pending confirmation |

---

## Evidence and Record Limitations

The weekly records are retrospective summaries.

They preserve the distinction between scheduled
milestones, reported development activities,
repository evidence, and actual delivery dates.

No unrecorded meeting attendance or formal task
assignment is claimed.

Participant feedback represents informal formative
playtesting rather than a controlled experiment.

The development-stage demos and the final integrated
public release are treated as different build scopes.

The detailed feedback and design responses are
available in the linked progress, decision, and
playtesting documents.

---

## Supplementary Delivery Record — 10–11 December 2026

The team supplied the updated public game link and
four-chapter browser build.

The project lead integrated the latest build and reported
successful local acceptance testing.

Next actions:

- Complete repository documentation reconciliation.
- Review automated checks.
- Obtain peer review.
- Verify the updated GitHub Pages deployment.
- Preserve a downloadable browser build.

This entry records a post-deadline delivery update.
It does not establish that a formal meeting took place.
