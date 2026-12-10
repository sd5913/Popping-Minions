# Development Progress Log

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


**Project:** The Next Stop  
**Team:** Popping Minions  
**Course:** SD5913 — Group Project 2026

This document records our weekly development progress, decisions, challenges, tutor feedback, and next steps.

---

## Week 1 — 5 November 2026

### Weekly Goal

Establish the narrative concept and development scope, and begin prototyping the first playable interaction.

### Completed Work

- Developed the initial narrative structure, including the prologue, four chapters, and epilogue.
- Defined the core design principle: **Failure is not the end.**
- Identified planned movement mechanics, gesture controls, and visual guidelines.
- Began exploring visual concepts for different game environments.
- Created the initial English game concept document in the shared GitHub repository.
- Implemented the first browser-based interactive prototype using HTML5 Canvas and JavaScript.
- Created a simplified 2.5D station environment and a character with an orange-red backpack.
- Implemented three-lane movement using the left and right arrow keys.
- Implemented continuous road-marking animation using requestAnimationFrame() to simulate forward movement.
- Maintained keyboard-controlled lane switching during the animation.

### Development Evidence

- [Game Concept Document](GAME_CONCEPT.md)
- Initial documentation commit: `551f302`
- Concept art: In progress; links will be added after assets are uploaded.

### Current Challenges

- Translating the narrative concept into a feasible interactive prototype.
- Establishing a consistent gameplay system across different environments.
- Evaluating gesture recognition for reliable player input.

### Testing

**Initial Interaction Test — 5 November 2026**

Tested the prototype locally in a web browser.

- The game canvas displayed successfully.
- The protagonist appeared in the station environment.
- Left and right arrow keys successfully changed the character's lane.

**Result:** Basic keyboard-controlled movement works.

**Limitations:** Automatic running, obstacles, jumping, collision detection, and gesture recognition have not yet been implemented.

External playtesting has not yet been conducted.

**Animation Test — 5 November 2026**

- Confirmed that the road markings animate continuously.
- Verified that the player can still switch lanes during animation.

**Result:** The initial forward-motion effect works locally.

**Limitation:** The prototype does not yet include moving obstacles, collision detection, or actual character running animations.

### Tutor Feedback

To be completed after the tutorial meeting.

### Next Steps

- Implement basic player movement.
- Add obstacles and collision feedback.
- Prototype continuation through an alternative path after a mistake.
- Test the interaction and document the results.

### Task Ownership

Individual responsibilities will be added after confirmation with the team.

### AI Assistance

AI was used to assist with the structure and English drafting of project documentation. The team is responsible for reviewing and validating the content. AI assistance during coding and asset development will be documented as it occurs.

AI also assisted in drafting the initial HTML Canvas prototype and keyboard movement code. The implementation was tested locally by a team member.

AI assisted with implementing the Canvas animation loop and road-marking movement. The functionality was tested locally by a team member.
### Moving Obstacle Prototype — 5 November 2026

**Implemented**
- Added a pencil-shaped obstacle to the 2.5D road.
- Implemented perspective scaling as the obstacle approaches.
- Used frame-time-based animation for obstacle movement.

**Local Testing**
- Confirmed that the yellow obstacle appears correctly.
- Verified that the obstacle moves toward the player and repeats.
- Confirmed that keyboard lane switching still works.

**Current Limitations**
- The obstacle currently stays in the center lane.
- Collision detection and alternative routes are not yet implemented.

**AI Assistance**
AI assisted with drafting and modifying the obstacle animation code. The resulting interaction was tested locally by a team member.

### Collision Detection Prototype — 5 November 2026

**Implemented**
- Added basic collision detection for the approaching pencil obstacle.
- Added visual feedback: "Hit! Keep going."
- Designed collisions to allow continued gameplay without a Game Over screen.

**Local Testing**
- Confirmed that collision feedback appears when the player remains in the center lane.
- Verified the initial collision interaction in the browser.

**Current Limitations**
- Collision detection is based on obstacle progress and lane position.
- Falling onto an alternative route has not yet been implemented.
- Further testing is needed for different movement timings.

**AI Assistance**
AI assisted with drafting the collision detection logic and integrating visual feedback. The prototype was tested locally by a team member.

**Next Step**
Implement the alternative-path mechanism so that a collision can lead to a different route instead of restarting the game.


### Alternative Route Prototype — 5 November 2026

**Implemented**
- Added a transition from the main road to a lower route after collision.
- Added a short falling animation.
- Changed the road appearance to indicate the alternative route.
- Allowed the player to continue moving without restarting.

**Local Testing**
- Verified the falling transition after collision.
- Confirmed that the lower route appears.
- Confirmed that keyboard movement continues on the alternative route.
- No Game Over screen is triggered.

**Current Limitations**
- The lower route uses a simplified visual representation.
- Additional obstacles and narrative events are not yet implemented.

**AI Assistance**
AI assisted with implementing the route state transitions and falling animation. The interaction was tested locally by a team member.

**Next Step**
Add automated code checks using GitHub Actions.

### Automated Code Checks — 5 November 2026

**Implemented**
- Created a GitHub Actions workflow for automated code checks.
- Configured checks for pushes to main and pull requests.
- Added required-file verification and JavaScript syntax checking.

**Testing**
- Successfully triggered the first GitHub Actions workflow.
- Confirmed that the first workflow run completed with a green Success status.
- Verified that the automated checks passed.

**Current Limitations**
- The workflow currently checks file existence and JavaScript syntax.
- Gameplay behaviour and collision logic are not yet automatically tested.

**AI Assistance**
AI assisted with drafting and configuring the GitHub Actions workflow.

**Next Step**
Continue developing the interactive gameplay and introduce automated gameplay tests where appropriate.
### Jump Animation Prototype — 5 November 2026

**Implemented**
- Added Space-key input for jumping.
- Implemented a vertical jump animation.
- Added automatic landing after each jump.
- Preserved lane switching and existing road animations.

**Local Testing**
- Confirmed that pressing Space triggers a visible jump.
- Verified that the character returns to the ground.
- Confirmed that lane switching and obstacle animations still work.

**Current Limitations**
- Jumping does not yet prevent obstacle collisions.
- Jump timing and collision avoidance still need testing.

**AI Assistance**
AI assisted with implementing the jump animation and keyboard input. The functionality was tested locally by a team member.

**Next Step**
Connect jumping to collision detection so players can avoid obstacles.

---

## End-of-Day Summary — 5 November 2026

### Overall Progress

Today, we progressed from the initial game concept to a functioning browser-based interaction prototype.

**Completed Milestones**

- Established the narrative concept, core gameplay direction, and initial project scope.
- Developed a simplified 2.5D station environment using HTML5 Canvas and JavaScript.
- Implemented three-lane keyboard movement.
- Added continuous road animation to simulate forward movement.
- Created a perspective-scaled, moving pencil obstacle.
- Implemented basic collision detection and visual feedback.
- Added an alternative-route transition after collision, allowing the player to continue instead of restarting.
- Implemented keyboard-controlled jumping and automatic landing.
- Configured GitHub Actions for basic automated code checks.

### Testing and Validation

Local browser testing confirmed that:

- Keyboard-controlled lane switching works.
- Road and obstacle animations run continuously.
- Collision feedback is displayed.
- The player can transition to an alternative route and continue moving.
- The jump animation responds to the Space key.

The initial GitHub Actions workflow also completed successfully.

### Current Limitations

- Jumping is not yet connected to obstacle collision avoidance.
- The lower route remains a simplified prototype.
- Gesture recognition has not yet been integrated.
- Visual assets and narrative scenes are still under development.
- External playtesting has not yet been conducted.
- Automated gameplay behaviour tests have not yet been implemented.

### Next Development Priorities

1. Connect jump timing to collision detection.
2. Improve obstacle avoidance and route transitions.
3. Introduce additional visual assets and narrative elements.
4. Begin testing gesture-based controls.
5. Prepare an integrated core experience for the 12 November tutor review.

### Development Evidence

- Repository: https://github.com/sd5913/Popping-Minions
- Latest verified commit: `3dd224e`
- CI configuration commit: `dff36d2`
- Detailed implementation and testing notes are recorded in the milestone entries above.

### AI Assistance and Reflection

AI assisted with code drafting, debugging guidance, documentation, and GitHub Actions configuration. The implemented interactions were tested locally by a team member.

The main achievement of this development session was demonstrating the core narrative idea through interaction: a mistake can lead to a different path rather than ending the journey.

Further development will focus on improving the interaction quality and integrating the narrative experience.

## 24 November 2026 — Chapter 02 countryside asset handoff

The countryside scene contributor completed the current Blender modeling and UV-texturing iteration using Codex connected to Blender. This sync adds the editable scene, supplied texture archive, and two rendered views to [the scene asset folder](../art-assets/chapter-02-countryside/README.md).

Completed work includes the countryside environment layout and textured visual treatment shown in the previews. Archive integrity was checked during the upload preparation. Opening the scene in Blender, checking texture links on another machine, runtime export, collision setup, and browser gameplay integration remain to be verified or implemented.

---

## 7 December 2026 — Final Integrated Build and Local Validation

### Completed Work

- Imported the latest integrated browser build into games/open-wild-final.
- Integrated the illustrated prologue, chapter transitions and epilogue with playable Chapters 01, 03 and 04.
- Preserved Chapter 02 as an illustrated narrative transition.
- Included visual assets, music, environmental sounds, voice dialogue and chapter-specific interaction tutorials.
- Preserved earlier prototypes, development sources and repository history.
- Updated the root README with the final game overview, chapter artwork, controls, technical implementation and project documentation.
- Updated the GitHub Pages workflow to deploy the final integrated browser build directly.

### Local Testing and Validation

The integrated game was served locally using Python HTTP Server and tested in a web browser.

Observed results:

- Prologue and narrative assets loaded successfully.
- Chapter 01 loaded and progressed to the following narrative transition.
- Chapter 03 loaded successfully, including its hand-tracking dependencies.
- Chapter 04 loaded successfully, including environmental textures, audio and gesture tutorial assets.
- The journey progressed to the epilogue.
- The tester confirmed that the integrated game ran successfully.

The HTTP server log recorded successful requests for the main game resources. A missing favicon.ico was observed but did not affect gameplay.

### Technical Decisions

- Maintain the final integrated browser build separately from earlier editable development versions.
- Use static HTTPS hosting through GitHub Pages.
- Preserve the existing development history and earlier playable builds.
- Retain chapter-specific interaction systems within the shared narrative interface.

### Known Limitations

- Chapter 02 is not independently playable in this release.
- Cross-browser compatibility and external user validation require further testing.
- Complete asset attribution and formal Scrum role confirmation remain pending.
- The final public deployment has not yet been verified.

### AI Assistance

ChatGPT assisted with repository organization, deployment configuration, README drafting and development documentation.

The team member reviewed the integration and performed the local gameplay test.

### Next Steps

- Complete final repository checks.
- Commit and push the integrated release.
- Request peer review through a pull request.
- Verify the public GitHub Pages deployment after merge.
- Update the project management records using verified development evidence.


---

# Consolidated Weekly Development Record

**Documentation date:** 9 December 2026<br>
**Period covered:** Teaching Weeks 08–13 and final delivery<br>
**Record type:** Retrospective consolidation

This section supplements the original development records above.
The existing historical entries have been preserved.

The following timeline combines repository evidence with the
team lead's retrospective account of development activities,
tutor feedback, playtesting, and design decisions.

The weekly dates represent scheduled teaching milestones,
not independently verified meeting timestamps.

Detailed supporting documents:

- [Tutor Feedback and Project Decision Log](DECISION_LOG.md)
- [Playtesting and Design Iteration Report](PLAYTESTING.md)
- [Team Contributions and Credits](CREDITS.md)
- [GitHub Project Board](https://github.com/orgs/sd5913/projects/34)

---

## Week 08 — Project Initiation and Concept Selection

**Scheduled milestone:** 29 October 2026

### Weekly Goal

Establish a feasible project concept, identify the intended
audience, explore interaction possibilities, and agree on
an initial development direction.

### Work Completed

- Explored three alternative game concepts.
- Presented the concepts to the teaching assistant.
- Selected The Next Stop — The Open Wild as the project direction.
- Discussed narrative possibilities and gameplay mechanisms.
- Explored sound, body movement, facial movement, and
  conventional keyboard interaction.
- Established the shared GitHub repository.

### Tutor and Teaching Assistant Feedback

The teaching assistant considered the selected concept
suitable for the available development period.

The teaching assistant suggested introducing obstacles,
rewards, and consequences while maintaining a positive
overall player experience.

The tutor encouraged the team to investigate alternative
input methods, including sound and body movement.

### Problems and Blockers

- Several interaction approaches were under consideration.
- The final technical architecture had not been established.
- The team needed to balance creative ambition with
  implementation feasibility.

### Decisions and Adaptations

The team selected a narrative-driven interactive game
rather than attempting to develop all three concepts.

Early development would prioritise a working interaction
prototype before detailed visual production.

Related decisions: D01 and D02.

### Testing and Validation

Concept-level feasibility was discussed with the teaching
assistant and tutor.

No formal participant playtest is recorded for this week.

### Team Contributions

The team collaboratively explored the initial concepts
and discussed the development direction.

Yan Yan contributed to the initial repository setup.

Yichen Huang contributed to project planning, gameplay
concept development, and team coordination.

Exact individual ownership of all early concept tasks
was not consistently recorded.

### Development Evidence

- `89541ac` — Initial repository commit.
- [Week 08 milestone](https://github.com/sd5913/Popping-Minions/issues/23).

### Next Development Goal

Produce a working prototype that demonstrates movement,
obstacles, jumping, and alternative gameplay outcomes.

---

## Week 09 — First Working Interaction

**Scheduled milestone:** 5 November 2026

### Weekly Goal

Develop the first playable interaction and evaluate
the feasibility of alternative input methods.

### Work Completed

The team developed an early HTML5 Canvas and JavaScript
prototype using basic geometric visual elements.

The prototype included:

- Forward movement and road animation.
- Three-lane movement.
- Obstacle placement.
- Collision detection and feedback.
- Alternative routes following mistakes.
- Jumping interaction.
- Initial automated code checks.

The project concept, development progress, and initial
technical documentation were added to the repository.

### Tutor Feedback

The team demonstrated the basic playable prototype.

The tutor responded positively to the initial gameplay
direction and encouraged continued development.

The prototype established a foundation for further
motion-based interaction exploration.

### Problems and Blockers

The team explored sound-based running and jumping control,
but the approach was not selected for continued development.

The early visual environment was intentionally simple.

Real-camera interaction required further implementation
and testing.

### Decisions and Adaptations

The team prioritised body-movement interaction rather
than continuing to develop several input modalities.

Keyboard interaction remained an alternative input
method for development and fallback purposes.

The fail-forward gameplay direction was retained.

Related decision: D03.

### Testing and Validation

The team conducted local functional checks of the
initial gameplay mechanisms.

Automated code checks were established.

These checks supported the early prototype but did not
establish real-camera interaction reliability.

### Team Contributions

Yichen Huang contributed to the initial playable
prototype, core gameplay mechanisms, project documentation,
and development coordination.

The team collaboratively discussed the narrative and
interaction direction.

### Development Evidence

- `551f302` — Initial project concept.
- `2cdbc98` — Development progress record.
- `aaf4f7d` — First playable prototype.
- `e86b9b2` — Road animation.
- `213fb1b` — Obstacle development.
- `4e3f271` — Collision feedback.
- `f631029` — Alternative route mechanism.
- `dff36d2` — Automated code checks.
- `802f88a` — Code-check record.
- `3dd224e` — Jumping interaction.
- `65f50ea` — Development summary.
- `513e206` — Initial credits.
- `c15ee51` — Local setup documentation.
- [Week 09 milestone](https://github.com/sd5913/Popping-Minions/issues/24).

### Next Development Goal

Expand the prototype into a coherent narrative experience,
establish chapter responsibilities, and develop more
advanced motion-based interactions.

---

## Week 10 — Integrated Core Experience and Narrative Direction

**Scheduled milestone:** 12 November 2026

### Weekly Goal

Define the narrative structure, establish the four
chapter experiences, and investigate a more convincing
spatial gameplay environment.

### Work Completed

The team developed the main narrative framework around
a student who encounters unexpected events while
attempting to arrive on time for an examination.

The story explored uncertainty, alternative paths,
personal reflection, and the acceptance of mistakes.

The team established a shared design direction:

- Narrative-driven gameplay.
- Upper-body physical interaction.
- Four visually differentiated chapters.
- Different transportation and movement mechanisms.
- Non-punitive progression.
- NPC encounters and narrative guidance.

Chapter responsibilities were established:

| Member | Principal Chapter |
|---|---|
| Duan Xiaoying (Ember) | Chapter 01 |
| Xie Yilin (Shally) | Chapter 02 |
| Yan Yan (Amy) | Chapter 03 |
| Yichen Huang (Vivien) | Chapter 04 |

The team also developed NPC dialogue, obstacle avoidance,
and additional interaction mechanisms.

### Tutor Feedback

The tutor responded positively to the narrative and
physical interaction direction.

The team discussed the limitations of a flat visual
representation of forward movement.

The tutor encouraged further exploration of spatial
interaction and browser-based 3D environments.

### Problems and Blockers

- The original 2D environment provided limited spatial depth.
- The complete chapter architecture was not yet established.
- Motion interaction required further development.
- A proposed external gameplay integration encountered
  a source-code access limitation.

### Decisions and Adaptations

The team decided to develop visually distinct chapters
within a shared narrative framework.

Three.js was explored as a possible technical foundation
for more convincing spatial interaction.

Related decisions: D04 and D05.

### Testing and Validation

The team continued development-stage functional checks
of the prototype and its interaction mechanisms.

A formal external participant test is not recorded
for this teaching week.

### Team Contributions

Yichen Huang contributed to narrative development,
level planning, core gameplay design, and technical
direction.

Xie Yilin contributed to narrative and level planning.

Yan Yan contributed to narrative, interaction development,
and the evolving gameplay implementation.

Duan Xiaoying contributed to visual direction and
Chapter 01 development.

### Development Evidence

- `5ef5b34` — NPC dialogue, obstacle interaction, and progress.
- `6185269` — Development contribution by Yan Yan.
- `22c4a20` — External gameplay reference.
- [PR #2 — Chapter 01 interaction prototype](https://github.com/sd5913/Popping-Minions/pull/2).
- [Issue #4 — External source limitation](https://github.com/sd5913/Popping-Minions/issues/4).
- [Week 10 milestone](https://github.com/sd5913/Popping-Minions/issues/25).

### Next Development Goal

Develop chapter environments, investigate Blender-to-Three.js
integration, and evaluate camera-based gameplay through
formative testing.

---

## Week 11 — Technical Exploration and First Playtest

**Scheduled milestone:** 19 November 2026

### Weekly Goal

Improve the core interaction, investigate 3D environment
integration, and collect formative player feedback.

### Work Completed

The team continued developing browser-based gameplay,
including movement, obstacles, and camera-based interaction.

The runner prototype and hand-tracking development
were integrated into the repository through reviewed
development activities.

The team explored Blender environment production and
Three.js integration.

The first formative playtesting round was conducted
with eight participants.

### Tutor Feedback

The tutor encouraged closer inspection of AI-generated
implementation details and requested relevant GitHub
pull request information for technical review.

A written formative review was recorded in Issue #5.

The review recognised the fail-forward concept,
narrative interaction, alternative controls, and
camera lifecycle handling.

It also recommended:

- Clearer identification of development builds.
- Real-camera playtesting.
- Stronger alternative-route meaning.
- Investigation of dialogue choice behaviour.
- Improved progress documentation.
- Clearer external integration status.

The written review was based on repository inspection
rather than a completed live webcam playthrough.

### Problems and Blockers

Blender-to-Three.js integration produced several issues:

- Incorrect object scales and positions.
- Camera perspective differences.
- Missing or inconsistent materials.
- Reduced visual quality.
- Complex rendering demands.
- Lag during camera-enabled interaction.

The team attempted to reconstruct environments using
basic Three.js geometry, but the initial visual results
remained below the intended quality.

### Decisions and Adaptations

The team retained the core gameplay direction while
continuing to investigate the environment architecture.

The external gameplay source-access limitation was
addressed through independent reimplementation,
according to the team lead's account.

The exact date and complete implementation mapping
of that decision remain unconfirmed.

Related decisions: D06 and D07.

### Testing and Validation

Round 1 involved four team members and four external
participants.

Key findings included:

- Chapter 01 gameplay was understandable, but visual
  quality and jumping responsiveness required refinement.
- Six participants experienced difficulty collecting
  the bicycle in Chapter 02.
- Chapter 03's basic gameplay was reported to work normally.
- Chapter 04 shoulder-based steering was insufficiently
  responsive.

The team identified clearer guidance, more forgiving
interaction, improved motion recognition, and visual
refinement as development priorities.

See [Playtesting Report, Round 1](PLAYTESTING.md).

### Team Contributions

The team continued developing the assigned chapters.

Yichen Huang contributed to technical exploration,
motion interaction development, and Chapter 04.

Yan Yan contributed to the evolving runner and
camera-based interaction implementation.

Xie Yilin and Duan Xiaoying continued developing
their respective chapter environments and assets.

### Development Evidence

- `af6f75a` — Keyboard and dynamic obstacle development.
- `e1e1dca` — Runner prototype integration.
- `6cde1f2` — Hand-tracking integration.
- [PR #6 — Runner prototype](https://github.com/sd5913/Popping-Minions/pull/6).
- [PR #7 — Hand-tracking integration](https://github.com/sd5913/Popping-Minions/pull/7).
- [Issue #3 — Real-camera testing checklist](https://github.com/sd5913/Popping-Minions/issues/3).
- [Issue #5 — Formative review](https://github.com/sd5913/Popping-Minions/issues/5).
- [Week 11 milestone](https://github.com/sd5913/Popping-Minions/issues/26).

### Next Development Goal

Prepare a delivery candidate, improve visual consistency,
address camera-related performance issues, and conduct
further participant testing.

---

## Week 12 — Delivery Candidate and Second Playtest

**Scheduled milestone:** 26 November 2026

### Weekly Goal

Prepare more developed chapter environments, investigate
alternative rendering approaches, and refine the
experience through a second round of playtesting.

### Work Completed

The team produced additional chapter assets and
development builds.

Chapter 01 and Chapter 02 Blender source assets
were recorded in the repository.

The repository structure and development documentation
were further organised.

Browser deployment and continuous delivery
infrastructure were developed.

Yichen Huang investigated a layered-image rendering
approach for the Chapter 04 river environment.

The proposed layers included the boat, foreground
elements, near mountains, intermediate mountains,
and distant scenery.

The second formative playtesting round was conducted
with six participants.

### Tutor Feedback

The tutor expressed concerns about replacing the
existing 3D environments entirely with layered
two-dimensional images.

The tutor explained that Blender and Three.js use
different rendering approaches, which could produce
different visual results.

The team was encouraged to continue investigating
the environmental implementation rather than
abandoning the established gameplay mechanisms.

### Problems and Blockers

- Complex 3D environments continued to affect performance.
- Visual results did not consistently match Blender.
- Camera-enabled gameplay remained noticeably laggy.
- Chapter 02 environmental lighting was too dark.
- Chapter 03 recovery involved limited active interaction.
- Chapter 04 paddle geometry intersected during movement.
- Different chapter gestures created learning demands.
- Some players did not understand the narrative motivation.

A cloud-browser review also encountered WebGL
initialisation problems.

This limited verification of some development builds
through that environment.

### Decisions and Adaptations

The team did not adopt the fully layered 2D approach
as its final general architecture.

Instead, the experiment informed further exploration
of lighter environmental implementation methods.

The team also prioritised:

- Brighter visual presentation.
- More active environmental challenges.
- Improved boat and paddle geometry.
- Clearer gesture onboarding.
- More consistent selected gesture mappings.
- Improved narrative introduction and ending.

Related decision: D08.

### Testing and Validation

Round 2 involved six participants.

The exact participant composition was not retained.

Feedback identified visual, interaction, narrative,
and technical performance issues.

The camera-related performance problem was not
fully resolved during this week.

See [Playtesting Report, Round 2](PLAYTESTING.md).

### Team Contributions

Yichen Huang explored alternative rendering approaches
and continued refining Chapter 04.

Xie Yilin contributed Chapter 02 environmental
design and Blender assets.

Duan Xiaoying contributed Chapter 01 environmental
design and Blender assets.

Yan Yan continued developing gameplay interaction
and narrative refinement.

### Development Evidence

- `722e001` — Chapter 02 Blender asset handoff.
- `6f3c87b` — Chapter organisation.
- `0b659e9` — Browser deployment development.
- `494326f` — Chapter 04 source references.
- `02ce38b` — Chapter 01 Blender asset handoff.
- `7c699ec` — Scrum and pull request checks.
- `d2b5426` — Art asset index.
- `6b2312f` — Runner dependency update.
- `b39ea9e` — Repository reorganisation.
- `1dbeb88` — Repository organisation integration.
- [PR #8 — Delivery candidate documentation](https://github.com/sd5913/Popping-Minions/pull/8).
- [PR #9 — Repository organisation](https://github.com/sd5913/Popping-Minions/pull/9).
- [Week 12 milestone](https://github.com/sd5913/Popping-Minions/issues/27).

### Next Development Goal

Identify a practical environment architecture that
balances spatial interaction, visual quality, runtime
performance, and the remaining development time.

---

## Week 13 — Technical Pivot and Final Development Demo

**Scheduled milestone:** 3 December 2026

### Weekly Goal

Resolve major implementation limitations, refine the
chapter experiences, and prepare the project for
final integration and delivery.

### Work Completed

Following further technical investigation and tutor
feedback, the team adopted a hybrid 2D/3D approach.

Yichen Huang proposed combining basic Three.js
spatial structures with detailed two-dimensional
visual assets positioned within the environment.

The team adapted its chapter development to the
revised implementation direction.

The development-stage refinements included:

- Chapter 01 gesture thresholds and jump timing.
- Chapter 02 bicycle guidance and visual refinement.
- Chapter 03 active platform crossing and gesture variety.
- Chapter 04 two-handed paddle-inspired steering.
- Short gesture tutorials.
- Camera positioning guidance.
- Improved environmental and interaction audio.
- Narrative introduction and ending refinement.

The third formative playtesting round was conducted
with nine participants.

### Tutor Feedback

The tutor examined the AI-assisted implementation
and identified differences between the intended
3D environment architecture and the generated result.

The feedback reinforced the need to inspect generated
code rather than evaluating visual appearance alone.

According to the team lead's recollection, the tutor
responded positively to the revised hybrid approach.

### Problems and Blockers

- The previous technical approach had consumed
  substantial development time.
- Independently developed chapters required integration.
- Camera-based interaction still required validation.
- The final release scope needed to be clearly established.
- Complete release-specific regression testing remained
  outstanding.

### Decisions and Adaptations

The team adopted the hybrid environment approach to
balance spatial interaction, visual detail, performance,
and development effort.

Selected gesture mappings were aligned across chapters
to reduce unnecessary learning demands.

Narrative guidance was refined in response to earlier
participant feedback.

Related decision: D09.

### Testing and Validation

Round 3 involved four team members and five external
participants.

All nine expressed positive overall feedback according
to the team lead's retrospective account.

Reported improvements included:

- Visual quality and chapter differentiation.
- Narrative clarity.
- Gesture responsiveness.
- Active environmental interaction.
- Overall gameplay experience.

Participants reported smoother camera-enabled gameplay.

No quantitative frame-rate, latency, or recognition
accuracy measurements were retained.

The tested development demo included independently
developed Chapter 02 gameplay.

It must not be treated as identical to the final
integrated public release.

See [Playtesting Report, Round 3](PLAYTESTING.md).

### Team Contributions

Yichen Huang contributed to the revised technical
direction, project coordination, Chapter 04 development,
motion interaction, and integration preparation.

Xie Yilin continued refining Chapter 02, including
its countryside and cycling experience.

Yan Yan refined Chapter 03 and made substantial
contributions to the prologue and epilogue.

Duan Xiaoying refined Chapter 01 and contributed
to project merging and integration.

### Development Evidence

- `241ec89` — Open Wild development build.
- `bf1a192` — Open Wild v6 publication.
- `1866981` — Chapter 04 runner deployment.
- `3139841` — Public game homepage link.
- `74b3248` — Chapter 01 sunrise refinement.
- [PR #13 — Open Wild v6](https://github.com/sd5913/Popping-Minions/pull/13).
- [PR #15 — Chapter 01 refinement](https://github.com/sd5913/Popping-Minions/pull/15).
- [Chapter 02 development branch](https://github.com/sd5913/Popping-Minions/tree/codex/ch02-countryside-standalone).
- [Chapter 03 development branch](https://github.com/sd5913/Popping-Minions/tree/feat/chapter-03-voiced-v10).
- [Chapter 04 development branch](https://github.com/sd5913/Popping-Minions/tree/feat/ch04-river-standalone).
- [Week 13 milestone](https://github.com/sd5913/Popping-Minions/issues/28).

### Next Development Goal

Integrate the final delivery build, verify its
browser-based operation, complete peer review,
and establish the public deployment.

---

## Final Delivery — Integration and Deployment

**Actual dates:** 6–7 December 2026

### Delivery Goal

Deliver a working browser-based game, preserve
development evidence, and provide clear access
to the public project.

### Work Completed

- Submitted the repository URL through Canvas
  on 6 December 2026.
- Continued standalone chapter development.
- Integrated the selected final game build.
- Organised the final game directory.
- Updated repository documentation.
- Updated the GitHub Pages deployment workflow.
- Added automated verification of the integrated build.
- Completed peer review of the final release.
- Merged and deployed the final integrated release
  on 7 December 2026.

### Final Release Scope

The final public release contains:

- Prologue.
- Playable Chapter 01.
- Chapter 02 narrative transition.
- Playable Chapter 03.
- Playable Chapter 04.
- Epilogue.

Chapter 02's independently developed gameplay
remains available in its development branch.

Its complete gameplay is not integrated into the
final public release.

The precise reason and timing of this integration
decision require further team confirmation.

Related decision: D10.

### Testing and Validation

The team verified local browser playback and
narrative progression through the integrated build.

Automated code checks passed.

The final release received peer approval.

GitHub Pages deployment completed successfully.

Initial public browser playback was verified.

The opening background image was reported to
load relatively slowly.

Comprehensive cross-browser testing and external
playtesting of the exact final release remain
unverified.

### Team Contributions

Yichen Huang contributed to final integration,
testing, repository management, deployment, and
delivery documentation.

Duan Xiaoying contributed to project merging
and final release peer review.

All four members contributed to the chapter
development and overall game experience.

### Development Evidence

- `520adfe` — Standalone Chapter 04 development.
- `74400b2` — Chapter 04 deployment workflow.
- `2b73e5b` — Final integrated game release.
- `d50d69e` — Final release merge.
- [PR #22 — Final integrated release](https://github.com/sd5913/Popping-Minions/pull/22).
- [Final delivery milestone](https://github.com/sd5913/Popping-Minions/issues/29).
- [Public game](https://sd5913.github.io/Popping-Minions/).

### Delivery Date Clarification

The assignment deadline was 6 December 2026.

The repository URL was submitted on that date.

The final integrated public release was merged
and deployed on 7 December 2026.

These activities must not be treated as having
occurred before the original deadline.

---

## Post-Delivery Documentation Consolidation

**Actual date:** 9 December 2026

### Documentation Goal

Improve the accessibility and traceability of
existing development activities and project evidence.

### Work Completed

- Clarified individual team contributions.
- Updated team role documentation.
- Updated credits and technology references.
- Linked the GitHub Project Board from the README.
- Updated deployment information.
- Verified repository and project access settings.
- Organised retrospective playtesting records.
- Organised retrospective tutor feedback and decisions.
- Consolidated the weekly development timeline.

### Development Evidence

- `b3cc2e5` — Team contribution documentation.
- `013ce62` — Project Board and navigation update.
- `d6ea628` — Team documentation merge.
- `fa55adb` — Retrospective playtesting report.
- `eb51c80` — Retrospective tutor feedback and decision log.
- [PR #30 — Team contributions and documentation](https://github.com/sd5913/Popping-Minions/pull/30).

The playtesting and decision-log commits were created
on the documentation branch.

They were not part of the original deadline submission.

### Remaining Verification

- Complete source-code mapping for the final Chapter 01 build.
- Complete third-party asset attribution.
- Repository security and privacy review.
- Release-specific cross-browser regression testing.
- Formal confirmation of outstanding Scrum role assignments.
- Tutor permission for post-deadline documentation additions.

---

## Consolidated Milestone Summary

| Milestone | Recorded Outcome | Evidence Status |
|---|---|---|
| Week 08 — Project initiation | Concept selected and repository established | Repository and retrospective account |
| Week 09 — First working interaction | Playable prototype and initial code checks | Repository evidence |
| Week 10 — Core experience | Narrative, chapter direction, and interaction development | Repository and retrospective account |
| Week 11 — Formative evaluation | First playtest and technical investigation | Eight participant sessions reported |
| Week 12 — Delivery candidate | Chapter assets, deployment work, and second playtest | Six participant sessions reported |
| Week 13 — Final refinement | Hybrid approach and revised development demo | Nine participant sessions reported |
| Final submission | Repository URL submitted on 6 December | Canvas submission record |
| Final deployment | Integrated release deployed on 7 December | PR and deployment evidence |
| Documentation consolidation | Retrospective records prepared on 9 December | Documentation branch commits |

---

## Documentation and Evidence Limitations

The retrospective timeline supplements rather than
replaces the original development records.

The exact attendance, timestamps, and task assignments
of every weekly meeting were not consistently retained.

Individual task ownership is described only where
supported by repository evidence or the team lead's
account.

The three playtesting rounds represent 23 cumulative
participant sessions, not necessarily 23 unique people.

Participant feedback is descriptive and retrospective.

No controlled performance study or validated health
outcome assessment was conducted in the available record.

The timeline distinguishes independently developed
chapter prototypes from the final integrated release.

The actual submission, deployment, and documentation
dates have been preserved.

---

## Supplementary CH03 Visual Development Evidence

### Visual Concept and 3D Environment Development

The following image preserves the earlier CH03
Blender environment development evidence.

![CH03 Blender environment development](evidence/week10-art-direction/18-ch03-art-direction.webp)

*CH03 — After the Fall: Blender scene development.*

The scene explores architectural ruins, monumental
stairs, a large suspended clock and a central portal.
These elements establish the chapter's atmosphere
and spatial composition.

The supplementary concept illustration presents
the intended visual direction more clearly.

![CH03 visual concept](evidence/ch03-concept/26-ch03-art-direction.webp)

Together, these images illustrate the relationship
between visual direction and 3D environment
development. They do not establish an exact
source-to-build correspondence or a verified
chronological sequence.

See [Visual Evidence](VISUAL_EVIDENCE.md) for the
complete archive.

This supplementary record was added retrospectively
on 9 December 2026. The exact creation date of the
newly supplied concept illustration is unverified.

---

## 10–11 December 2026 — Four-Chapter Integration

### Delivered increment

- Received the updated four-chapter browser build.
- Integrated CH02 into the shared narrative experience.
- Verified all four chapter entry files and URL configurations.
- Preserved the previous release and repository history.
- Preserved the team-updated README cover separately.
- Checked the syntax of the parent JavaScript files.
- Completed 12 local manual acceptance checks.

### Evaluation

The project lead reported that all four chapters,
the narrative sequences, chapter transitions, camera
interaction and keyboard alternatives worked successfully.

Overall feedback was positive.

### Remaining verification

- GitHub peer review and deployment.
- Online verification of the updated repository build.
- Exact editable source-to-build correspondence.
- Broader browser compatibility and asset attribution.

This work occurred after the 6 December assignment deadline.
