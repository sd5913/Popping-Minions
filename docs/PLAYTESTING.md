# Playtesting and Design Iteration Report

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


**Project:** The Next Stop — The Open Wild<br>
**Course:** SD5913 Group Project<br>
**Testing period:** Teaching Weeks 11–13, November–December 2026<br>
**Documentation date:** 9 December 2026<br>
**Record type:** Retrospective documentation of development-stage playtesting

---

## 1. Testing Objectives

The team conducted three rounds of formative playtesting during
development to identify usability problems, evaluate interaction
mechanisms, improve visual presentation, and refine the overall
narrative experience.

The main evaluation objectives were:

- Understand whether players could easily learn the core gameplay.
- Identify problems with motion recognition and gesture sensitivity.
- Evaluate obstacle interactions and task completion.
- Examine the visual quality and readability of each chapter.
- Identify performance problems when camera tracking was enabled.
- Understand whether players could follow the narrative.
- Collect feedback to guide subsequent design and development.

The project followed an iterative, user-centred design approach,
in which player feedback informed subsequent development decisions.

## 2. Testing Overview

| Round | Teaching Week | Participants | Main Focus |
|---|---|---:|---|
| Round 1 | Week 11 | 8 | Core gameplay and initial interaction usability |
| Round 2 | Week 12 | 6 | Technical stability and experience refinement |
| Round 3 | Week 13 | 9 | Final development demo and design validation |
| Total | Weeks 11–13 | 23 participant sessions | Iterative evaluation |

Round 1 involved four team members and four external participants.

Round 2 involved six participants. The exact composition of this
group was not retained in the available retrospective record.

Round 3 involved four team members and five external participants.

Participants may have taken part in more than one round.
Therefore, 23 represents cumulative participant sessions rather
than 23 unique individuals.

The evaluation consisted of informal gameplay observation,
participant feedback, and team discussion. It was not a controlled
experiment or a standardised questionnaire study.

---

## 3. Round 1 — Initial Playtesting

**Teaching Week:** Week 11<br>
**Participants:** 8

### 3.1 Testing Focus

The first round focused on the initial playable chapter prototypes,
basic movement mechanisms, obstacle interactions, motion controls,
and early visual environments.

At this stage, the team was still exploring the integration of
Blender assets, Three.js environments, and camera-based interaction.

### 3.2 Chapter 01 — Avenue of Right Answers

Three participants reported that the environment appeared relatively
simple, although the gameplay mechanisms were clear and understandable.

One additional participant also expressed a positive opinion of the
basic gameplay but suggested improving the visual style.

Some obstacle interactions were difficult to complete because
players could see an approaching obstacle but could not always
trigger a jump early enough to avoid it.

Identified issues:

- Limited visual quality in the early environment.
- Insufficiently responsive jumping interactions.
- Difficulty coordinating obstacle timing and movement input.

Design response:

- Continue improving the visual environment.
- Refine gesture recognition and jump timing.
- Adjust movement thresholds through further testing.
- Preserve the understandable core running and jumping mechanisms.

### 3.3 Chapter 02 — Beyond the City

Six of the eight participants reported difficulty collecting the
bicycle at the correct moment.

The bicycle appeared shortly after entering the relevant section.
Without advance instructions, players could easily pass it before
understanding that it was an interactive object.

Identified issues:

- Insufficient advance guidance.
- Limited reaction time.
- Unnecessary frustration caused by missing the bicycle.

Design response:

- Change bicycle collection into an optional interaction.
- Allow players to continue even if they miss the bicycle.
- Add an introductory prompt explaining the upcoming bicycle task.
- Add another prompt when the player approaches the bicycle.

This adjustment also supported the central design philosophy of
the game: failure should not prevent the journey from continuing.

### 3.4 Chapter 03 — After the Fall

All eight participants reported that the basic gameplay worked
normally during this round.

No major chapter-specific usability problem was recalled from
this initial test.

However, the team continued exploring opportunities to increase
the richness of player interaction and environmental challenges.

### 3.5 Chapter 04 — The River Without a Course

The initial rowing interaction relied on shoulder movement to
control the direction of the boat.

Participants reported that the recognition was not sufficiently
responsive, making steering less reliable.

Identified issues:

- Limited sensitivity of shoulder-based movement recognition.
- Inconsistent steering response.
- Early-stage environmental and visual quality.

Design response:

- Explore hand-based steering instead of relying only on shoulders.
- Refine the mapping between physical movement and boat direction.
- Continue improving the environment and visual assets.

### 3.6 Overall Findings

Participants generally found the gameplay mechanisms understandable.

However, the early environments required further visual refinement,
and several interaction mechanisms needed additional development.

The team prioritised interaction reliability, clearer guidance,
visual quality, and more forgiving gameplay.

---

## 4. Round 2 — Technical and Experience Refinement

**Teaching Week:** Week 12<br>
**Participants:** 6

### 4.1 Testing Focus

The second round examined the improved chapter prototypes,
environmental presentation, camera-based interaction, and
technical stability.

### 4.2 Chapter 01

Participants generally considered the gameplay experience positive.

The team continued refining obstacle timing, movement recognition,
and the responsiveness of jumping interactions.

### 4.3 Chapter 02

Participants suggested that the environment was too dark and
could benefit from further visual improvement.

Design response:

- Adjust the overall colour palette and lighting.
- Develop a brighter watercolour-inspired illustration style.
- Continue improving the bicycle interaction and environmental
  presentation.

### 4.4 Chapter 03

An important interaction limitation was identified in the
large-gap sequence.

In the earlier implementation, the player fell into the gap
and subsequently climbed out automatically.

This provided limited opportunities for active participation.

Design response:

- Replace the passive recovery sequence with a more active
  platform-crossing challenge.
- Require meaningful player interaction during the sequence.
- Explore additional gesture types and branching routes.

### 4.5 Chapter 04

The boat could jump in the development version tested during
this period.

However, the movement sometimes caused the paddle to intersect
with the boat or surrounding geometry.

Design response:

- Refine the boat and paddle models.
- Investigate the relationship between movement animations
  and object positions.
- Continue improving rowing interaction and visual feedback.

### 4.6 Motion Learning and Interaction Consistency

Across the development-stage testing, four participants reported
that the different gestures used in different chapters were
difficult to learn within the available time.

The team recognised that interaction variety could also create
additional learning demands.

Design response:

- Reduce unnecessary differences between chapter controls.
- Align parts of the bicycle and rowing interaction mappings.
- Introduce short gesture tutorials before gameplay.
- Provide clearer instructions for correct body positioning.

### 4.7 Narrative Understanding

Feedback collected during Weeks 11 and 12 indicated that some
players did not fully understand:

- Why the protagonist was continuously rushing.
- Why the protagonist encountered multiple different environments.
- Why collecting objects and memories was important.
- How the individual chapters related to the overall story.

Yan Yan led further refinement of the prologue and epilogue,
including the narrative introduction, scene transitions,
story progression, and concluding reflection.

### 4.8 Performance Issues

The most significant technical issue was reduced responsiveness
when camera tracking and complex scene rendering operated
simultaneously.

Participants reported noticeable lag when the camera was enabled.

The team attempted further optimisation during Week 12, but
the performance problem was not fully resolved within that week.

This became an important development priority for Week 13.

---

## 5. Round 3 — Final Development Demo Playtesting

**Teaching Week:** Week 13<br>
**Participants:** 9

### 5.1 Testing Focus

Following a substantial change in the technical implementation,
the third round evaluated:

- Visual quality and differentiation between chapters.
- Camera-based motion interaction.
- Gameplay responsiveness.
- Gesture tutorials and onboarding.
- Narrative clarity and emotional engagement.
- Overall game experience and replay interest.

### 5.2 Overall Participant Feedback

All nine participants expressed positive opinions of the
overall development demo and its visual presentation.

Participants particularly appreciated the distinct visual
styles of the chapters, the narrative introduction, the
concluding story sequence, and the small animated scenes.

Players also reported that NPC appearances and narrative
guidance helped them understand the story progression and
feel more involved in the journey.

### 5.3 Descriptive Feedback Summary

| Feedback Item | Participants |
|---|---:|
| Positive overall game experience | 9/9 |
| Positive visual presentation and chapter differentiation | 9/9 |
| Positive narrative guidance and immersion | 9/9 |
| Enjoyed Chapter 03 crossing and branching routes | 6/9 |
| Satisfied with the revised Chapter 04 interaction | 6/9 |
| Considered the Chapter 02 cycling experience improved | 5/9 |
| Satisfied with the revised Chapter 03 gesture mechanisms | 5/9 |
| Reported improved Chapter 04 interaction effects | 4/9 |

These feedback categories may overlap. They represent
retrospectively recalled participant feedback rather than
scores obtained through a standardised satisfaction scale.

### 5.4 Chapter 01 — Responsive Running and Jumping

Earlier tests revealed that some obstacles were difficult
to avoid because the gesture-triggered jump was not always
recognised at the appropriate moment.

Through repeated testing, the team adjusted movement thresholds
and gesture-trigger ranges.

The final development-stage interaction retained both lateral
movement and vertical jumping.

The revised design aimed to improve responsiveness while
preserving the physical movement requirements of the chapter.

### 5.5 Chapter 02 — Improved Cycling Experience

The bicycle interaction was refined to reduce the consequences
of missing the collection opportunity.

The team introduced clearer guidance and continued improving
the visual representation of cycling.

Five participants reported that the revised cycling experience
felt more convincing and enjoyable.

To reduce learning demands, parts of the bicycle control
mapping were aligned with the rowing interaction.

These findings relate to the independently developed Chapter 02
prototype and development demo, not the final public release.

### 5.6 Chapter 03 — Active Challenges and Gesture Variety

The earlier passive falling-and-recovery sequence was redesigned
as an active platform-crossing challenge.

The revised interaction required the player to participate
in crossing the large gap.

The team also expanded the gesture vocabulary beyond vertical
hand movement by introducing fist gestures and lateral hand
movement.

Six participants particularly enjoyed the crossing sequence,
environmental challenges, and branching routes.

Five participants expressed satisfaction with the revised
gesture mechanisms.

These changes increased interaction variety while supporting
the project's intention to encourage upper-body movement.

### 5.7 Chapter 04 — Embodied Rowing Interaction

The initial shoulder-based control was replaced with a
two-handed gesture inspired by holding a paddle.

The revised motion mapping was:

| Physical Gesture | Virtual Action |
|---|---|
| Left hand higher than right hand | Steer left |
| Both hands at approximately equal height | Continue forward |
| Right hand higher than left hand | Steer right |

Both hands needed to remain visible to the camera.

The team added guidance on sitting distance and camera framing
to help players position their hands correctly.

Additional water sounds and interaction audio were introduced
to strengthen the relationship between physical movement
and virtual rowing.

Six participants expressed satisfaction with the revised
interaction mechanism, and four specifically reported
improvements in the interaction effects.

Participants also described the revised controls as responsive.

### 5.8 Narrative Refinement

Yan Yan made substantial contributions to the refinement of
the prologue and epilogue.

The revised narrative addressed earlier feedback about the
protagonist's motivation and the relationship between chapters.

The development included:

- A clearer introduction to the protagonist's situation.
- Stronger motivation for continuing the journey.
- More understandable connections between environments.
- Improved narrative guidance and NPC interactions.
- A more meaningful concluding reflection.

The final round received positive feedback on the narrative
introduction, ending, and overall story experience.

---

## 6. Cross-Chapter Interaction Improvements

### 6.1 Interaction Consistency

The team recognised that completely different gestures in
every chapter could create unnecessary learning demands.

Parts of the cycling and rowing control mappings were aligned
to support the transfer of previously learned interactions.

### 6.2 Gesture Tutorials

Short gesture tutorials of approximately three to five seconds
were introduced in the development-stage chapter designs.

Players were guided to perform the required gestures correctly
before proceeding into the main gameplay.

The intended benefits were:

- Faster understanding of the controls.
- Clearer expectations before gameplay.
- Reduced frustration caused by incorrect gestures.
- More consistent interaction between physical movement
  and virtual actions.

### 6.3 Camera Position Guidance

Players were instructed to maintain an appropriate sitting
distance from the camera.

For two-handed interactions, both hands needed to remain
inside the camera frame.

This guidance was introduced to address recognition problems
observed during earlier testing.

---

## 7. Technical Performance and Visual Iteration

The initial development approach relied heavily on complex
3D environments and imported Blender assets.

During Weeks 11 and 12, the team encountered problems involving:

- Model scale and positioning.
- Camera alignment.
- Missing textures and materials.
- Differences between Blender and browser rendering.
- Reduced responsiveness during camera-based interaction.

Following further technical exploration and tutor feedback,
the team adopted a hybrid 2D/3D environment approach.

Basic spatial structures, such as roads and mountains, could
be constructed using Three.js geometry.

More visually complex elements could be represented using
2D image assets positioned within the 3D environment.

This approach aimed to balance visual quality, spatial depth,
development effort, and runtime performance.

During the Week 13 development-demo testing, participants
reported smoother gameplay and improved responsiveness,
including when camera tracking was enabled.

No formal frame-rate, latency, or gesture-recognition accuracy
measurements were retained. Therefore, the performance
improvements are reported as qualitative observations.

---

## 8. Feedback-to-Design Traceability

| Identified Issue | Design Response | Reported Outcome |
|---|---|---|
| Early visual environments appeared simple | Refine visual styles and adopt hybrid environments | Positive final-round visual feedback |
| Bicycle collection was easily missed | Optional collection and advance prompts | Improved cycling experience |
| Chapter 01 jumping was difficult to trigger | Adjust gesture thresholds and timing | Improved perceived responsiveness |
| Chapter 02 environment was too dark | Brighter watercolour-inspired visual direction | Improved visual presentation |
| Chapter 03 recovery was passive | Introduce active platform crossing | Six participants enjoyed crossing and branching |
| Chapter 03 gesture variety was limited | Introduce fist and lateral hand gestures | Five participants satisfied with revised gestures |
| Chapter 04 shoulder recognition was unreliable | Adopt two-handed paddle-inspired control | Six participants satisfied with revised interaction |
| Paddle geometry intersected during movement | Refine models and movement relationships | Optimisation attempted; no isolated regression record |
| Different controls were difficult to learn | Align selected gestures and introduce tutorials | Positive qualitative feedback on revised interaction |
| Hands were not always fully visible | Add camera framing and sitting-distance guidance | Improved perceived interaction reliability |
| Story motivation was unclear | Refine prologue, epilogue and NPC guidance | Positive final-round narrative feedback |
| Camera-enabled gameplay was laggy | Adopt a lighter hybrid environment approach | Smoother gameplay reported in final development demo |

---

## 9. Development Evidence

The following repository records provide supporting evidence
of development activities and technical implementation.

They do not independently establish participant counts or
verify every recalled playtesting observation.

- [Issue #3 — Chapter 01 gesture playtesting](https://github.com/sd5913/Popping-Minions/issues/3)
- [Issue #5 — Formative review](https://github.com/sd5913/Popping-Minions/issues/5)
- [PR #2 — Chapter 01 interaction prototype](https://github.com/sd5913/Popping-Minions/pull/2)
- [PR #7 — Hand tracking integration](https://github.com/sd5913/Popping-Minions/pull/7)
- [PR #8 — Delivery candidate documentation](https://github.com/sd5913/Popping-Minions/pull/8)
- [Chapter 02 standalone development](https://github.com/sd5913/Popping-Minions/tree/codex/ch02-countryside-standalone/games/CH02-Countryside)
- [Chapter 03 development source](https://github.com/sd5913/Popping-Minions/tree/feat/chapter-03-voiced-v10/games/demos/chapter-03-after-the-fall)
- [Chapter 04 standalone development](https://github.com/sd5913/Popping-Minions/tree/feat/ch04-river-standalone/games/CH04-River)
- [PR #22 — Final integrated release](https://github.com/sd5913/Popping-Minions/pull/22)

Issue #3 contains a manual testing checklist, but its closed
status alone does not establish that every checklist item
was completed.

The participant feedback in this report is based on the
team lead's retrospective account of the testing activities.

---

## 10. Testing Limitations and Release Scope

The following limitations should be considered when interpreting
the findings:

- The three rounds were informal formative playtests.
- Team members participated alongside external participants.
- Participant overlap between rounds was not recorded.
- The exact participant composition of Round 2 was not retained.
- Individual questionnaires and complete session logs are
  not available in this retrospective record.
- Exact test dates, browser versions, device specifications,
  and build identifiers were not consistently recorded.
- Participant counts for individual feedback categories
  were retrospectively recalled.
- No formal performance benchmarks were retained.
- No validated measures of physical activity, psychological
  wellbeing, or cognitive load were collected.

The Week 13 testing concerned development-stage demos and
chapter prototypes.

The final integrated public release contains three playable
chapters, with Chapter 02 presented as a narrative transition.

Chapter 02's independently developed gameplay and its
playtesting results must not be interpreted as evidence
that the complete bicycle chapter is playable in the
final integrated public release.

The team lead reported that all three playable chapters
had undergone real-camera testing during development.
This does not establish comprehensive cross-browser or
release-specific regression testing.

The repository URL was submitted through Canvas on
6 December 2026.

The final integrated release was merged and deployed on
7 December 2026 through PR #22.

This report was prepared retrospectively on 9 December 2026.
It does not represent documentation submitted before the
original assignment deadline.

---

## 11. Conclusion

Across three rounds of formative playtesting, the team
collected feedback from 23 cumulative participant sessions.

The findings informed improvements in visual presentation,
motion interaction, gameplay guidance, narrative clarity,
and technical implementation.

The most important design developments included:

- More forgiving task completion.
- Improved gesture mapping and responsiveness.
- Active rather than passive gameplay challenges.
- Reduced interaction learning demands.
- Stronger narrative motivation and emotional coherence.
- A hybrid environment approach balancing visual quality
  and technical performance.

The final development-demo feedback was positive across
all nine participants.

Although further systematic evaluation would be required
to establish measurable performance and wellbeing outcomes,
the iterative process demonstrates how participant feedback
informed the development of the game.

The Next Stop — The Open Wild aims to offer a meaningful,
motion-based interactive journey in which mistakes do not
end the experience and alternative paths remain possible.

---

## Latest Build — Manual Acceptance Testing

**Date:** 11 December 2026 (Hong Kong time)

**Tester:** Yichen Huang, project lead

**Environment:** Local HTTP server on port 18762.

**Build:** Four-chapter browser build supplied on 10 December.

| Test item | Reported result |
| --- | --- |
| Prologue | Pass |
| CH01 — Avenue of Right Answers | Pass |
| CH01 to CH02 transition | Pass |
| CH02 — Someone Else's Pace | Pass |
| CH02 to CH03 transition | Pass |
| CH03 — After the Fall | Pass |
| CH03 to CH04 transition | Pass |
| CH04 — The River Without a Course | Pass |
| Epilogue | Pass |
| Camera permissions and motion interaction | Pass |
| Keyboard alternative controls | Pass |
| Overall runtime experience | Pass |

**Result: 12/12 manual acceptance checks passed.**

The project lead reported positive overall feedback.

This acceptance test is separate from the three formative
playtest rounds and does not change the previously reported
23 cumulative participant-sessions.

It is not an independent external evaluation, quantitative
performance benchmark or comprehensive cross-browser test.
