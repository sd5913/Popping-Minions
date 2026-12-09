# Sprint 1 · Concept and first runner
29 October–12 November 2026 · Reconstructed from GitHub evidence.

## Sprint Planning

- PB-01: Define the premise, chapters and fail-forward mechanic.
- PB-02: Prototype three-lane movement, moving obstacles, jumping and continuing after a collision.
- PB-09: Prepare a Chapter 01 gesture playtest with a manual fallback.

Sources: [week 1 goals and next steps](../docs/PROGRESS.md), [Phase 1 draft PR #2](https://github.com/sd5913/Popping-Minions/pull/2).

## Sprint Review

- The initial Canvas prototype and design notes were committed. The progress log records local checks for movement, jumping, collisions and the alternative route.
- Chapter 01 input and narrative experiments were opened as draft PR #2. The real-webcam acceptance test remained open in issue #3.

Evidence: [progress and tests](../docs/PROGRESS.md), [issue #3](https://github.com/sd5913/Popping-Minions/issues/3).

## Sprint Retrospective

- The progress log identifies reliable gesture recognition and translating the story into playable interactions as early constraints.
- Proposed follow-up for team confirmation: demonstrate one playable chapter with keyboard first, then test the same flow on a real webcam and record the result against a commit.
- Meeting date, participants and agreed actions await team confirmation.


---

# Consolidated Sprint 1 Review

**Project:** The Next Stop — The Open Wild<br>
**Sprint period:** 29 October–12 November 2026<br>
**Teaching weeks:** Weeks 08–10<br>
**Documentation date:** 9 December 2026<br>
**Record type:** Retrospective sprint consolidation

This section supplements the original Sprint 1 records.

It consolidates the recorded development outcomes,
tutor feedback, technical exploration, and subsequent
development priorities.

It does not claim that a formal Sprint Review or
Retrospective meeting was held at a particular time.

## 1. Sprint Goal

Establish a feasible interactive game concept and
produce an initial playable prototype that validates
the core gameplay direction.

The sprint also aimed to establish the narrative,
intended audience, interaction approach, and
principal chapter responsibilities.

## 2. Product Backlog and Sprint Scope

The following table summarises the relevant
development scope retrospectively.

| Work Item | Related Backlog | Recorded Outcome |
|---|---|---|
| Establish game concept and narrative | PB01 | Initial direction established |
| Develop a playable interaction prototype | PB02 | Initial Canvas prototype implemented |
| Explore alternative input methods | Interaction exploration | Motion-based interaction prioritised |
| Investigate real-camera interaction | PB09 | Further development and testing required |
| Establish chapter responsibilities | Chapter planning | Four principal chapter owners identified |
| Establish development infrastructure | Repository and CI | Shared repository and initial automated checks established |

The table describes observed development outcomes
rather than a reconstructed formal sprint commitment.

## 3. Weekly Development Outcomes

| Week | Scheduled Milestone | Main Outcome |
|---|---|---|
| Week 08 | 29 October | Concept selection and initial interaction exploration |
| Week 09 | 5 November | First playable prototype |
| Week 10 | 12 November | Narrative direction, chapter planning, and further interaction development |

Detailed weekly records are available in:

- [Development Progress](../docs/PROGRESS.md)
- [Weekly Sync](weekly-sync.md)

## 4. Delivered Increment

The principal technical increment was an initial
browser-based game prototype developed using
HTML5 Canvas and JavaScript.

The prototype included:

- Forward movement.
- Animated road representation.
- Three-lane navigation.
- Obstacles.
- Collision detection and feedback.
- Jumping.
- Alternative routes following mistakes.

Further development introduced NPC dialogue
and additional gameplay interaction.

The prototype established the foundations of
the fail-forward gameplay concept.

Mistakes were intended to create alternative
experiences rather than immediately terminate
the player's journey.

The visual environment remained intentionally
simple during this stage.

## 5. Design and Narrative Outcomes

The team selected The Next Stop — The Open Wild
after exploring three alternative concepts.

The intended audience included students and
young adults experiencing academic pressure,
uncertainty, and sedentary routines.

The narrative explored a student's interrupted
journey to an examination and subsequent
encounters with unexpected environments.

The design direction combined:

- Interactive storytelling.
- Upper-body physical interaction.
- Distinct chapter environments.
- Non-punitive progression.
- Alternative paths.
- Emotional reflection.

The intended physical and emotional benefits
were design objectives rather than validated
health outcomes.

## 6. Team Contributions and Responsibilities

| Team Member | Relevant Sprint Contribution |
|---|---|
| Yichen Huang (Vivien) | Project coordination, gameplay concept, initial prototype, interaction exploration, documentation |
| Xie Yilin (Shally) | Narrative development, level planning, chapter concept development |
| Yan Yan (Amy) | Initial repository contribution, narrative and gameplay development |
| Duan Xiaoying (Ember) | Visual concept development and chapter planning |

By Week 10, the principal chapter responsibilities
had been established.

| Chapter | Principal Owner |
|---|---|
| Chapter 01 | Duan Xiaoying |
| Chapter 02 | Xie Yilin |
| Chapter 03 | Yan Yan |
| Chapter 04 | Yichen Huang |

These responsibilities reflect known contributions
and the team lead's retrospective account.

They do not establish unrecorded formal Scrum
role assignments.

See [Team Contributions](../docs/CREDITS.md).

## 7. Acceptance Evidence

The following table records available evidence
for the sprint outcomes.

| Outcome | Evidence | Assessment |
|---|---|---|
| Shared project repository | Initial commit `89541ac` | Established |
| Initial project concept | Commit `551f302` | Documented |
| First playable prototype | Commit `aaf4f7d` | Implemented |
| Road animation | Commit `e86b9b2` | Implemented |
| Obstacle interaction | Commit `213fb1b` | Implemented |
| Collision feedback | Commit `4e3f271` | Implemented |
| Alternative routes | Commit `f631029` | Implemented |
| Jumping interaction | Commit `3dd224e` | Implemented |
| Automated checks | Commits `dff36d2` and `802f88a` | Established |
| Local setup instructions | Commit `c15ee51` | Documented |
| NPC dialogue and interaction | Commit `5ef5b34` | Further developed |
| Real-camera reliability | PR #2 and Issue #3 | Not fully verified at this stage |
| External gameplay integration | Issue #4 | Source-access limitation |

The recorded outcomes are not presented as
originally agreed formal acceptance criteria.

Automated code checks did not independently
establish real-camera interaction reliability.

## 8. Sprint Review — Tutor Feedback Summary

### Week 08

The teaching assistant supported the selected
project concept and suggested introducing
obstacles, rewards, and consequences.

The tutor encouraged the exploration of
alternative input methods, including body
movement and sound-based interaction.

### Week 09

The tutor responded positively to the basic
playable prototype and core gameplay direction.

The team decided to prioritise body-movement
interaction following early input experiments.

### Week 10

The tutor supported the narrative direction
and the relationship between physical movement
and gameplay.

The team discussed using Three.js to create
more convincing spatial depth and environmental
interaction.

These feedback summaries are paraphrased from
the team lead's retrospective account.

See [Decision Log](../docs/DECISION_LOG.md),
decisions D01–D05.

## 9. Scope Adaptations

### Input Method Prioritisation

The team explored sound-based running and
jumping control.

The approach was not selected for continued
development.

Camera-based body movement became the
principal interaction direction.

Conventional input remained available as
a development and fallback approach.

### Visual and Technical Direction

The initial 2D Canvas prototype was retained
as a foundation for gameplay validation.

The team subsequently explored Three.js
for more convincing spatial environments.

### Parallel Chapter Development

The team established four distinct chapter
experiences within a shared narrative.

Each member became responsible for a
principal chapter.

This supported parallel development while
retaining a common project direction.

## 10. Risks and Blockers

| Risk or Blocker | Response | Sprint-End Status |
|---|---|---|
| Excessive input-method scope | Prioritise motion interaction | Direction selected |
| Limited environmental depth | Explore Three.js | Further investigation required |
| Camera recognition reliability | Continue development and testing | Not fully verified |
| External gameplay source unavailable | Investigate alternative implementation | Unresolved at this stage |
| Multiple independent chapter experiences | Establish chapter responsibilities | Integration planning required |
| Incomplete formal task records | Maintain repository evidence | Further documentation required |

## 11. Sprint Retrospective

The following reflection was prepared
retrospectively on 9 December 2026.

### What Worked Well

- Early concept exploration supported project selection.
- A simple prototype enabled rapid gameplay validation.
- Core gameplay was developed before detailed visuals.
- Automated checks were introduced early.
- Tutor feedback helped narrow the interaction scope.
- Chapter responsibilities supported parallel development.

### What Could Have Been Improved

- Real-camera interaction could have been evaluated earlier.
- Input experiments could have been documented more systematically.
- Representative 3D environments could have been tested earlier.
- Formal task ownership and acceptance criteria could have been clearer.
- Tutor feedback could have been recorded immediately after each review.

### Lessons for the Next Sprint

The team needed to validate the technical
feasibility of the proposed visual environments
while continuing to refine motion interaction.

The initial prototype demonstrated the core
gameplay direction but did not resolve the
technical demands of the complete experience.

## 12. Carryover to Sprint 2

| Follow-up Activity | Relevant Responsibility |
|---|---|
| Develop camera-based gameplay | Yichen Huang and Yan Yan |
| Develop Chapter 01 environment | Duan Xiaoying |
| Develop Chapter 02 environment | Xie Yilin |
| Develop Chapter 03 environment | Yan Yan |
| Develop Chapter 04 environment | Yichen Huang |
| Investigate Blender-to-Three.js integration | Shared development responsibility |
| Conduct real-camera formative testing | Shared team responsibility |
| Refine narrative and interaction consistency | Shared design responsibility |
| Continue repository and progress documentation | Repository maintainers |

These activities describe subsequent development
priorities and known responsibilities rather
than verified original meeting assignments.

## 13. Supporting Repository Evidence

### Milestone Issues

- [Week 08 — Project initiation](https://github.com/sd5913/Popping-Minions/issues/23)
- [Week 09 — First working interaction](https://github.com/sd5913/Popping-Minions/issues/24)
- [Week 10 — Integrated core experience](https://github.com/sd5913/Popping-Minions/issues/25)

The milestone issues were organised retrospectively.

They are navigation references rather than
contemporaneous evidence of task assignment.

### Development Issues and Pull Requests

- [PR #2 — Chapter 01 interaction prototype](https://github.com/sd5913/Popping-Minions/pull/2)
- [Issue #3 — Real-camera testing checklist](https://github.com/sd5913/Popping-Minions/issues/3)
- [Issue #4 — External gameplay source limitation](https://github.com/sd5913/Popping-Minions/issues/4)

### Related Documentation

- [Project Concept](../docs/GAME_CONCEPT.md)
- [Development Progress](../docs/PROGRESS.md)
- [Tutor Feedback and Decision Log](../docs/DECISION_LOG.md)
- [Weekly Sync](weekly-sync.md)
- [Product Backlog](product-backlog.md)
- [Team Roles](roles.md)
- [Project Board](https://github.com/orgs/sd5913/projects/34)

## 14. Evidence Limitations

This consolidated review was prepared after
the original development period and assignment
deadline.

The original Sprint 1 records have been preserved.

No formal meeting attendance, exact meeting
timestamps, or unrecorded sprint commitments
have been reconstructed as historical facts.

The sprint outcomes distinguish implemented
prototype features from unresolved technical
and validation requirements.

The retrospective documentation does not
change the actual development or delivery dates.
