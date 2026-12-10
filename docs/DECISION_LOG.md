# Tutor Feedback and Project Decision Log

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
**Development period:** Teaching Weeks 08–13, October–December 2026<br>
**Documentation date:** 9 December 2026<br>
**Record type:** Retrospective project management documentation

---

## 1. Purpose and Evidence

This document records the major design and technical decisions
made throughout the development of The Next Stop — The Open Wild.

It explains how the team responded to tutor feedback, participant
feedback, implementation difficulties, technical limitations,
and delivery constraints.

The record focuses on:

- Project scope and feasibility.
- Design rationale and alternative solutions.
- Tutor and teaching assistant feedback.
- Technical experimentation and problem-solving.
- User-centred design iteration.
- Risk management and scope adaptation.
- Final implementation and delivery decisions.

The oral feedback described in this document is based on the
team lead's retrospective account.

It is paraphrased rather than presented as verbatim quotations
or contemporaneous meeting minutes.

Repository commits, issues, pull requests, and development
branches are included as supporting evidence where available.

They establish related development activities but do not
independently verify every recalled conversation or decision.

---

## 2. Week 08 — Project Initiation and Scope Definition

**Scheduled milestone:** 29 October 2026

### 2.1 Initial Project Exploration

At the beginning of the project, the team explored three
alternative game concepts.

The concepts were presented to the teaching assistant,
including their proposed gameplay mechanisms, narrative
directions, and implementation possibilities.

The team needed to select a concept that was sufficiently
creative while remaining achievable within the available
course development period.

### 2.2 Teaching Assistant Feedback

The teaching assistant recommended developing the concept
that became The Next Stop — The Open Wild.

According to the team's recollection, the teaching assistant
considered its narrative and gameplay mechanisms suitable
for the available project timeframe.

The teaching assistant also suggested introducing additional
obstacles and reward or consequence mechanisms.

These elements could make the journey more engaging while
providing players with an overall positive experience.

### 2.3 Tutor Feedback

The team also discussed the proposed concept with the tutor.

The tutor encouraged the exploration of more engaging input
methods, including body movement and sound-based control.

Possible interactions included controlling lateral movement,
jumping, and movement speed through alternative input methods.

The feedback encouraged the team to investigate how physical
actions could increase both challenge and enjoyment.

### 2.4 Decision D01 — Select the Final Game Concept

**Decision:** Develop The Next Stop — The Open Wild.

**Rationale:**

- Suitable narrative and gameplay scope.
- Potential for creative interaction design.
- Feasibility within the course development period.
- Opportunities for meaningful physical interaction.
- Positive feedback from the teaching assistant.

### 2.5 Decision D02 — Explore Multimodal Input

The team initially considered several input approaches:

- Sound intensity and voice-based interaction.
- Body movement recognition.
- Facial movement recognition.
- Conventional keyboard interaction.

Rather than immediately developing all of these approaches,
the team decided to explore their feasibility through
early prototypes.

The initial priority was to establish a reliable core
interaction before investing heavily in visual production.

### 2.6 Outcome and Next Development Goal

The project direction was established.

The next development goal was to produce a basic playable
prototype and evaluate alternative interaction mechanisms.

Supporting repository evidence:

- Initial repository commit: `89541ac`.
- [Week 08 milestone](https://github.com/sd5913/Popping-Minions/issues/23).

---

## 3. Week 09 — First Working Interaction

**Scheduled milestone:** 5 November 2026

### 3.1 Prototype Development

The team developed an early two-dimensional game prototype
using HTML5 Canvas and JavaScript.

The prototype used simple geometric elements rather than
finished visual assets.

Its purpose was to validate the core gameplay before
developing the complete narrative and visual environments.

The initial implementation explored:

- Forward movement.
- Three-lane navigation.
- Obstacles and collision feedback.
- Jumping.
- Alternative routes following mistakes.

The team aimed to avoid a conventional game-over structure.

Instead, mistakes could lead to different routes or
alternative experiences.

### 3.2 Input Method Exploration

The team explored using sound intensity to control running
and jumping.

After several attempts, the team decided not to prioritise
sound-based control.

Body movement was considered a more suitable interaction
direction for the intended experience.

This also aligned with the project's emerging goal of
encouraging movement among sedentary players.

### 3.3 Tutor Feedback

The team demonstrated the basic playable prototype to
the tutor.

Although the visual design was still at an early stage,
the tutor responded positively to the core gameplay
mechanisms and the body-movement interaction direction.

The team was encouraged to continue developing the concept.

### 3.4 Decision D03 — Prioritise Motion-Based Interaction

**Selected approach:** Camera-based body movement.

**Alternative not prioritised:** Sound-based running and
jumping control.

**Rationale:**

- Better alignment with the physical interaction concept.
- Opportunities for meaningful movement-based gameplay.
- Reduced scope compared with supporting several input
  modalities simultaneously.
- Positive tutor feedback on the revised direction.

Keyboard interaction remained an important alternative
for accessibility and technical fallback.

### 3.5 Outcome and Next Development Goal

The team established an initial playable interaction
prototype.

The next goal was to expand the prototype into a coherent
narrative experience with distinct chapter environments
and more developed motion controls.

Supporting repository evidence:

- `aaf4f7d` — Initial playable prototype.
- `f631029` — Alternative route mechanism.
- `3dd224e` — Jumping interaction.
- `dff36d2` — Automated code checks.
- [Week 09 milestone](https://github.com/sd5913/Popping-Minions/issues/24).

---

## 4. Week 10 — Narrative, Visual Direction and Core Experience

**Scheduled milestone:** 12 November 2026

### 4.1 Narrative Development

The team established the main narrative framework.

The story was inspired by dreamlike journeys and the
unusual spatial logic associated with Alice in Wonderland.

The protagonist is a student attempting to arrive on time
for an examination.

Unexpected events interrupt the journey, leading the
protagonist through different environments and encounters.

The protagonist repeatedly experiences uncertainty,
changes of direction, and unexpected situations.

Through conversations with NPCs and other encounters,
the player gradually discovers that mistakes do not
necessarily prevent meaningful progress.

The intended emotional message was that life does not
require a single correct path.

Unexpected experiences and alternative decisions can
also lead to meaningful outcomes.

### 4.2 Physical Interaction and Design Objectives

The team intended to combine emotional relaxation with
opportunities for physical movement.

The interaction exploration included:

- Lateral upper-body movement.
- Raising and lowering the hands.
- Jumping-related gestures.
- Hand and arm movements.
- Other body-based control possibilities.

These interactions were intended to encourage sedentary
students and young adults to move during gameplay.

The physical and psychological benefits were design
objectives rather than clinically validated outcomes.

### 4.3 Visual Direction and Chapter Ownership

The team decided to develop four visually distinct chapters.

The visual exploration included hand-drawn, geometric,
pixel-inspired, watercolour-inspired, and three-dimensional
environmental approaches.

The different environments were intended to reinforce
the dreamlike nature of the journey.

Each team member took responsibility for a principal chapter.

| Team Member | Principal Chapter |
|---|---|
| Duan Xiaoying (Ember) | Chapter 01 |
| Xie Yilin (Shally) | Chapter 02 |
| Yan Yan (Amy) | Chapter 03 |
| Yichen Huang (Vivien) | Chapter 04 |

The team also collaborated on the overall narrative,
interaction design, integration, and supporting sequences.

### 4.4 Chapter-Level Gameplay Direction

The team explored different forms of transportation
and movement across the four chapters.

| Chapter | Main Gameplay Direction |
|---|---|
| Chapter 01 | Running, jumping and obstacle avoidance |
| Chapter 02 | Countryside exploration and cycling |
| Chapter 03 | Running, jumping and environmental challenges |
| Chapter 04 | River navigation and rowing |

The third chapter also explored a large environmental
gap as a distinctive gameplay challenge.

### 4.5 Tutor Feedback

The tutor responded positively to the narrative direction
and the intended relationship between movement and gameplay.

The team discussed how to create more convincing
environmental movement and spatial interaction.

The original two-dimensional prototype used a visual
representation of forward movement.

However, it did not fully reproduce the spatial behaviour
of objects approaching the player within a 3D environment.

The discussion encouraged further exploration of Three.js
and three-dimensional browser-based environments.

### 4.6 Decision D04 — Develop Distinct Chapter Experiences

The team decided to retain a shared narrative framework
while allowing each chapter to have a different visual
identity and movement experience.

**Rationale:**

- Reinforce the dreamlike narrative structure.
- Support parallel development by four team members.
- Increase visual and interaction variety.
- Allow individual creative contributions.

### 4.7 Decision D05 — Explore Three.js Environments

The team decided to investigate three-dimensional
browser-based environments rather than relying solely
on the initial two-dimensional prototype.

**Expected benefits:**

- More convincing spatial depth.
- Environmental objects approaching the player.
- More meaningful obstacle placement.
- Greater flexibility for movement and interaction.
- Improved environmental immersion.

### 4.8 Outcome and Next Development Goal

The narrative direction, chapter ownership, and visual
development approach were established.

The next goal was to investigate practical 3D environment
production and browser integration.

Supporting repository evidence:

- `5ef5b34` — Chapter interaction development.
- [PR #2 — Chapter 01 interaction prototype](https://github.com/sd5913/Popping-Minions/pull/2).
- [Week 10 milestone](https://github.com/sd5913/Popping-Minions/issues/25).

---

## 5. Week 11 — Technical Exploration and Formative Evaluation

**Scheduled milestone:** 19 November 2026

### 5.1 Blender and Three.js Exploration

Following classroom discussions about browser-based
3D environments, the team investigated using Blender
to create chapter environments for Three.js.

The team spent substantial development time producing
3D models and experimenting with browser integration.

The intended workflow was to preserve the visual
quality of the Blender environments while enabling
interactive gameplay in the browser.

### 5.2 Technical Problems

The team encountered several implementation difficulties:

- Imported models appeared at incorrect scales.
- Object positions did not always match the Blender scene.
- Camera perspectives were inconsistent.
- Some textures and materials disappeared after export.
- Browser rendering differed substantially from Blender.
- Complex environments increased runtime rendering demands.
- Camera-based motion recognition introduced additional
  performance challenges.

These issues prevented the team from achieving its
intended visual quality and interaction responsiveness.

### 5.3 Temporary Alternative

The team attempted to reconstruct environments directly
using basic Three.js geometry, referring to the original
Blender renderings.

This approach helped establish a basic interactive
environment.

However, the visual result remained relatively simple
and did not reproduce many of the intended material
and rendering qualities.

### 5.4 Tutor Feedback and Technical Investigation

The tutor reviewed the development direction and
encouraged the team to investigate whether important
implementation requirements had been missed during
AI-assisted development.

The tutor also requested relevant GitHub pull request
information so that the implementation could be examined
more closely.

The team recognised that generated code required
human inspection and technical validation.

A generated result could appear visually functional
without fully implementing the intended architecture.

### 5.5 Documented Formative Review

A formative review was recorded in GitHub Issue #5.

The review identified strengths including:

- The fail-forward gameplay concept.
- The relationship between obstacles and narrative events.
- Alternative interaction methods.
- Camera lifecycle and missing-hand feedback.

The review also identified areas requiring attention:

- Clearly identify the build being evaluated.
- Conduct real-camera playtesting.
- Strengthen the meaning of alternative routes.
- Investigate dialogue choice behaviour.
- Improve development progress documentation.
- Clarify the status of external gameplay integration.
- Prioritise a coherent playable experience.

The written review was based on repository inspection.

It did not claim to have completed a live webcam playthrough.

The team lead identified the reviewer as a tutor.

### 5.6 Decision D06 — Continue 3D Integration Investigation

The team decided not to abandon the interactive
3D environment direction immediately.

Instead, it retained the existing gameplay mechanisms
while continuing to investigate:

- Model export and import.
- Camera alignment.
- Material and texture handling.
- Rendering performance.
- AI-generated implementation quality.

### 5.7 Decision D07 — Independently Reimplement External Gameplay

A proposed external gameplay integration encountered
a source-code access limitation.

GitHub Issue #4 documented the difficulty of obtaining
the original source required for direct integration.

According to the team lead's retrospective account,
the relevant gameplay was subsequently implemented
independently rather than directly integrating the
unavailable external source.

The precise decision date and complete implementation
mapping have not been independently established.

### 5.8 First Playtesting Round

The team conducted an initial formative playtest
with eight participants.

The feedback identified problems involving:

- Early visual quality.
- Obstacle and jumping interactions.
- Bicycle collection guidance.
- Shoulder-based rowing recognition.
- Overall interaction refinement.

The team used this feedback to guide subsequent
development.

See [Playtesting Report](PLAYTESTING.md) for detailed
participant feedback and design responses.

### 5.9 Outcome and Next Development Goal

The team had established more developed gameplay and
motion interaction mechanisms.

However, visual integration and runtime performance
remained important unresolved issues.

The next goal was to prepare a more coherent delivery
candidate while investigating alternative rendering
approaches.

Supporting repository evidence:

- [Issue #3 — Real-camera playtesting](https://github.com/sd5913/Popping-Minions/issues/3).
- [Issue #4 — External source limitation](https://github.com/sd5913/Popping-Minions/issues/4).
- [Issue #5 — Formative review](https://github.com/sd5913/Popping-Minions/issues/5).
- [PR #6 — Runner prototype](https://github.com/sd5913/Popping-Minions/pull/6).
- [PR #7 — Hand tracking integration](https://github.com/sd5913/Popping-Minions/pull/7).
- [Week 11 milestone](https://github.com/sd5913/Popping-Minions/issues/26).

---

## 6. Week 12 — Delivery Candidate and Alternative Solutions

**Scheduled milestone:** 26 November 2026

### 6.1 Continuing Technical Difficulties

Despite repeated attempts, the team continued to
experience difficulties with complex Blender environments
and their browser-based implementation.

The main concerns remained:

- Differences in visual rendering quality.
- Model complexity.
- Material and texture consistency.
- Runtime responsiveness.
- Performance when camera tracking was enabled.

The team recognised that repeatedly applying the same
technical approach was not producing the desired result.

### 6.2 Layered Image Rendering Experiment

Yichen Huang investigated an alternative implementation
using rendered image layers.

The Chapter 04 river environment was used as an
example of this approach.

Instead of rendering every complex object directly
as 3D geometry, the environment could be separated
into multiple visual layers.

Possible layers included:

- The paper boat.
- Foreground environmental elements.
- Near mountains.
- Intermediate mountains.
- Distant mountains and background scenery.

Moving these layers at different speeds could simulate
depth and forward movement.

The approach was explored as a possible way to
preserve visual quality while reducing rendering demands.

### 6.3 Tutor Feedback

After discussing the layered-image approach, the tutor
expressed concerns about replacing the existing 3D
environment entirely with two-dimensional layers.

The tutor questioned whether this approach made
sufficient use of the team's existing 3D work.

The feedback indicated that the gameplay mechanisms
were not necessarily the main problem.

Instead, the environmental implementation required
further investigation.

The tutor also explained that Blender and Three.js
use different rendering approaches.

Therefore, a browser-based environment should not
necessarily be expected to reproduce the original
Blender rendering exactly.

### 6.4 Decision D08 — Do Not Adopt a Fully Layered 2D Solution

The team decided not to use the fully layered
two-dimensional approach as its final general
environmental architecture.

**Rationale:**

- Limited true spatial interaction.
- Reduced use of existing 3D assets.
- Potential limitations in environmental object placement.
- Tutor feedback encouraging further technical exploration.

The experiment nevertheless helped the team recognise
that complex visual elements did not always need to
be represented by expensive 3D geometry.

### 6.5 Second Playtesting Round

The second formative playtest involved six participants.

The feedback identified:

- Dark environmental presentation in Chapter 02.
- Limited active participation in the Chapter 03
  falling-and-recovery sequence.
- Paddle and boat geometry intersection in Chapter 04.
- Learning demands associated with different gestures.
- Narrative clarity issues.
- Noticeable lag during camera-enabled gameplay.

The team responded by refining visual direction,
interaction mechanisms, and narrative guidance.

The camera-related performance problem was not fully
resolved during this week.

Detailed findings are available in the
[Playtesting Report](PLAYTESTING.md).

### 6.6 Outcome and Next Development Goal

The team had produced chapter assets and development
builds but remained dissatisfied with visual consistency
and runtime performance.

The next priority was to identify a practical
implementation strategy that balanced:

- Spatial interaction.
- Visual quality.
- Camera recognition.
- Development effort.
- Runtime performance.

Supporting repository evidence:

- `722e001` — Chapter 02 Blender asset handoff.
- `02ce38b` — Chapter 01 Blender asset handoff.
- `0b659e9` — Browser deployment development.
- [PR #8 — Delivery candidate documentation](https://github.com/sd5913/Popping-Minions/pull/8).
- [PR #9 — Repository and chapter asset organisation](https://github.com/sd5913/Popping-Minions/pull/9).
- [Week 12 milestone](https://github.com/sd5913/Popping-Minions/issues/27).

---

## 7. Week 13 — Technical Pivot and Final Refinement

**Scheduled milestone:** 3 December 2026

### 7.1 Reassessment of the Existing Implementation

By Week 13, the team had achieved a basic playable
experience.

However, the team remained dissatisfied with the
environmental quality and responsiveness.

Repeated attempts to improve complex 3D imports
had consumed substantial development time.

The team needed a more practical approach to complete
the intended experience.

### 7.2 Tutor Feedback on AI-Assisted Implementation

According to the team lead's recollection, the tutor
further examined the AI-assisted development approach.

In the Chapter 04 example, the generated implementation
placed visual assets within the environment without
fully constructing the intended 3D spatial structure.

This suggested that important implementation
requirements had been omitted or simplified.

The feedback highlighted the importance of:

- Inspecting generated code.
- Verifying the actual scene architecture.
- Distinguishing visual appearance from implementation.
- Communicating technical requirements clearly.
- Testing whether generated solutions meet design goals.

### 7.3 Decision D09 — Adopt a Hybrid 2D/3D Environment

Yichen Huang proposed a revised implementation strategy
combining basic 3D spatial structures with selected
two-dimensional visual assets.

The proposed architecture consisted of:

1. Three.js geometry for basic spatial structures,
   including roads, mountains, and environmental surfaces.

2. Two-dimensional visual assets for selected complex
   objects, including vegetation, flowers, bicycles,
   NPCs, and decorative elements.

3. Placement of these visual assets at appropriate
   positions within the three-dimensional environment.

4. Continued support for interactive movement,
   environmental challenges, and camera-based controls.

AI-assisted visual production tools were used where
appropriate to support the creation of selected assets.

The team adapted its individual chapter development
according to this revised direction.

### 7.4 Rationale for the Technical Pivot

The hybrid approach was selected to balance several
competing requirements.

| Requirement | Intended Benefit |
|---|---|
| Spatial interaction | Retain meaningful 3D environment structure |
| Visual quality | Use detailed visual assets where appropriate |
| Runtime performance | Reduce unnecessary geometry complexity |
| Development efficiency | Reduce time spent on complex modelling |
| Camera interaction | Reduce competing rendering demands |
| Creative differentiation | Preserve distinct chapter visual styles |

The tutor responded positively to the revised
technical direction according to the retrospective account.

### 7.5 Implementation and Team Adaptation

The team substantially revised its development approach.

Each member continued working on their assigned chapter
while adapting the visual and technical implementation.

The development also incorporated findings from
earlier playtesting, including:

- Improved gesture-trigger thresholds.
- More forgiving bicycle collection.
- More active environmental challenges.
- Revised two-handed rowing interaction.
- Short motion tutorials.
- Camera framing guidance.
- Improved audio and environmental feedback.
- Refined narrative introduction and ending.

### 7.6 Narrative Refinement

Yan Yan made substantial contributions to the
prologue and epilogue.

Earlier participant feedback indicated that the
protagonist's motivation and the relationship between
the different environments were not always clear.

The narrative sequences were refined to improve
the introduction, progression, and concluding reflection.

### 7.7 Third Playtesting Round

Nine participants evaluated the development-stage demo.

The participants included four team members and
five external participants.

All nine provided positive overall feedback according
to the team lead's retrospective account.

Participants also reported improvements in:

- Visual presentation.
- Chapter differentiation.
- Gesture responsiveness.
- Narrative guidance.
- Environmental interaction.
- Overall gameplay experience.

The revised hybrid environment was reported to
operate more smoothly, including during camera-enabled
gameplay.

No formal performance benchmarks were retained.

The improvements are therefore described as qualitative
observations rather than measured performance gains.

See the [Playtesting Report](PLAYTESTING.md) for
the detailed findings and participant counts.

### 7.8 Outcome and Next Development Goal

The team established a revised technical direction
that better addressed its design and implementation goals.

The remaining priorities were chapter integration,
final testing, delivery documentation, and public
deployment.

Supporting repository evidence:

- `bf1a192` — Open Wild development release.
- `74b3248` — Chapter 01 scene refinement.
- [Chapter 02 standalone development](https://github.com/sd5913/Popping-Minions/tree/codex/ch02-countryside-standalone).
- [Chapter 03 development source](https://github.com/sd5913/Popping-Minions/tree/feat/chapter-03-voiced-v10).
- [Chapter 04 standalone development](https://github.com/sd5913/Popping-Minions/tree/feat/ch04-river-standalone).
- [Week 13 milestone](https://github.com/sd5913/Popping-Minions/issues/28).

---

## 8. Final Delivery and Scope Adaptation

### 8.1 Decision D10 — Final Integrated Release Scope

The final integrated public release contains:

- A narrative prologue.
- Three playable chapters.
- A Chapter 02 narrative transition.
- A concluding epilogue.

Chapter 02 had independently developed gameplay and
was included in development-stage playtesting.

However, its complete standalone gameplay was not
integrated into the final public release.

The final release scope must therefore be distinguished
from the broader development-stage prototypes.

The precise reasons and timing of the Chapter 02
integration decision require further team confirmation.

### 8.2 Final Integration and Verification

The final integrated build was prepared with:

- Browser-based game delivery.
- Chapter navigation and communication.
- Camera-based interaction support.
- Narrative sequences.
- Audio and visual assets.
- Automated repository checks.
- Public GitHub Pages deployment.

The final release was reviewed and merged through PR #22.

The team subsequently verified initial online playback.

Comprehensive release-specific external playtesting
and cross-browser regression testing remain unverified.

### 8.3 Actual Delivery Timeline

| Date | Recorded Activity |
|---|---|
| 6 December 2026 | Repository URL submitted through Canvas |
| 6 December 2026 | Standalone chapter development continued |
| 7 December 2026 | Final integrated release merged and deployed |
| 9 December 2026 | Team contribution documentation merged |
| 9 December 2026 | Retrospective project documentation prepared |

The assignment deadline was 6 December 2026.

Although the repository URL was submitted on that date,
the final integrated release was deployed afterwards.

This document does not alter or retrospectively
reclassify the actual delivery dates.

Supporting repository evidence:

- [PR #22 — Final integrated release](https://github.com/sd5913/Popping-Minions/pull/22).
- [PR #30 — Team contributions and documentation](https://github.com/sd5913/Popping-Minions/pull/30).
- [Final public game](https://sd5913.github.io/Popping-Minions/).

---

## 9. Consolidated Decision Register

| ID | Stage | Decision | Main Rationale |
|---|---|---|---|
| D01 | Week 08 | Select The Next Stop | Feasibility and teaching assistant feedback |
| D02 | Week 08 | Explore multimodal input | Tutor feedback and interaction opportunities |
| D03 | Week 09 | Prioritise motion interaction | Prototype exploration and design objectives |
| D04 | Week 10 | Develop distinct chapter experiences | Narrative variety and parallel development |
| D05 | Week 10 | Explore Three.js environments | Spatial depth and environmental interaction |
| D06 | Week 11 | Continue 3D integration investigation | Unresolved visual and technical limitations |
| D07 | Development stage | Independently reimplement external gameplay | Source-code access limitation |
| D08 | Week 12 | Do not adopt a fully layered 2D architecture | Spatial limitations and tutor feedback |
| D09 | Week 13 | Adopt hybrid 2D/3D environments | Visual quality, performance and feasibility |
| D10 | Final delivery | Deliver three playable chapters and a narrative transition | Recorded final release scope |

---

## 10. Technical Approach Comparison

| Approach | Main Strength | Main Limitation | Development Outcome |
|---|---|---|---|
| 2D Canvas prototype | Rapid gameplay validation | Limited environmental depth | Used for early interaction development |
| Complex imported 3D environments | Detailed spatial and visual ambition | Import, material and performance difficulties | Investigated extensively |
| Basic Three.js reconstruction | Direct control of spatial structures | Limited initial visual refinement | Used during technical exploration |
| Layered 2D rendering | Potentially lower rendering complexity | Limited true spatial interaction | Explored as an alternative |
| Hybrid 2D/3D environment | Balance between spatial structure and visual detail | Requires careful asset placement and optimisation | Adopted as the revised development direction |

This comparison reflects the team's development experience.

It is not a controlled technical benchmark.

---

## 11. Risk and Issue Management

| Risk or Issue | Observed Impact | Team Response | Recorded Outcome |
|---|---|---|---|
| Excessive input-method scope | Difficulty selecting reliable controls | Prioritise motion-based interaction | Revised interaction direction |
| Model scale and positioning errors | Incorrect browser environments | Investigate export and scene configuration | Further technical exploration |
| Camera mismatch | Inconsistent scene composition | Investigate camera configuration | Continued refinement |
| Missing textures and materials | Reduced visual quality | Investigate material handling and alternative assets | Revised visual approach |
| Complex rendering workload | Camera-enabled gameplay lag | Explore lighter environment architectures | Qualitative improvement reported |
| AI-generated implementation omissions | Mismatch between design and implementation | Human inspection and tutor guidance | Revised technical direction |
| External source unavailability | Direct integration blocked | Independent reimplementation | Reported by team lead |
| Different gestures across chapters | Increased learning demands | Align selected gestures and add tutorials | Revised onboarding |
| Unclear narrative motivation | Reduced story understanding | Refine prologue, epilogue and NPC guidance | Positive final-round feedback |
| Chapter integration limitations | Incomplete final chapter coverage | Retain standalone development and document release scope | Chapter 02 narrative transition |
| Multiple development builds | Potential delivery confusion | Establish a clear public release and README navigation | Final release deployed |
| Incomplete contemporaneous documentation | Reduced traceability of development decisions | Prepare clearly dated retrospective records | Documentation being consolidated |

---

## 12. Reflection on AI-Assisted Development

AI-assisted development supported the team's
implementation and visual production activities.

However, the development process demonstrated that
generated outputs could omit important requirements
or implement a simplified interpretation of the
intended design.

The team identified several practical lessons:

- Clearly specify the required interaction and architecture.
- Inspect generated code rather than relying only on appearance.
- Test implementation behaviour using actual devices.
- Compare alternative technical approaches.
- Preserve human responsibility for design decisions.
- Use tutor and participant feedback to guide refinement.
- Maintain transparent records of AI assistance.

The final technical direction resulted from iterative
human design decisions, technical exploration, feedback,
and AI-assisted implementation.

AI assistance did not replace the need for testing,
evaluation, or technical judgement.

---

## 13. Project Management Reflection

The project demonstrated the importance of adapting
development plans when implementation assumptions
proved difficult to achieve.

The team initially prioritised a highly detailed
three-dimensional visual approach.

Technical integration problems required repeated
experimentation and a substantial revision of the
environmental implementation.

The final hybrid approach reflected a compromise
between creative ambition, technical feasibility,
interaction quality, and available development time.

The project also demonstrated that user feedback
could reveal problems not apparent during development.

Examples included bicycle collection, gesture learning,
rowing recognition, narrative motivation, and active
participation in environmental challenges.

Future projects would benefit from:

- Earlier testing of representative 3D environments.
- Earlier camera-enabled performance evaluation.
- More systematic documentation of weekly feedback.
- Clearer identification of tested builds.
- Earlier integration of independently developed chapters.
- More complete regression testing.
- Quantitative performance measurements.
- Clearer acceptance criteria for AI-assisted development.

---

## 14. Related Documentation

- [Playtesting and Design Iteration Report](PLAYTESTING.md)
- [Development Progress](PROGRESS.md)
- [Game Concept](GAME_CONCEPT.md)
- [Level Design](LEVEL_DESIGN.md)
- [Team Contributions and Credits](CREDITS.md)
- [Weekly Project Records](../scrum/weekly-sync.md)
- [Product Backlog](../scrum/product-backlog.md)
- [Project Board](https://github.com/orgs/sd5913/projects/34)
- [Project README](../README.md)

---

## 15. Documentation Limitations

This document was prepared retrospectively on
9 December 2026.

The weekly headings refer to the scheduled teaching
milestones rather than verified meeting timestamps.

Oral tutor and teaching assistant feedback has
been paraphrased from the team lead's recollection.

Exact quotations, complete meeting attendance,
individual feedback timestamps, and contemporaneous
meeting minutes were not consistently retained.

Development evidence supports the existence of
related implementation activities but does not
independently establish every causal relationship.

The playtesting findings relate to development-stage
builds unless explicitly stated otherwise.

No formal performance measurements or validated
health-related outcome measures are claimed.

The record preserves the distinction between
development activity, retrospective documentation,
and actual submission and deployment dates.

---

## D11 — Complete Four-Chapter Integration

**Date:** 10–11 December 2026

The team supplied an updated browser-ready game containing
all four playable chapters.

The latest build replaces the earlier CH02 narrative
transition with the playable cycling chapter,
Someone Else's Pace.

The project lead imported the build and reported that all
12 local acceptance checks passed.

The earlier three-chapter delivery decision is retained
as part of the historical release record.

The exact historical reasons for the earlier CH02
integration limitation remain unverified.
