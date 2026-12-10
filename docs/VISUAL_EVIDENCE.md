# Visual Development Evidence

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


The Next Stop — The Open Wild

Compiled retrospectively on 9 December 2026 from team-supplied development images. Week 10 and Week 11 labels follow the team account; exact capture dates and build identifiers are not established for all images. These are historical development records, not proof of final-build acceptance, participant counts, or measured performance.

See [development progress](PROGRESS.md), [decision log](DECISION_LOG.md), [playtesting](PLAYTESTING.md), [source code](SOURCE_CODE.md), [credits](CREDITS.md), and [Sprint 1](../scrum/sprint1.md), [Sprint 2](../scrum/sprint2.md), [Sprint 3](../scrum/sprint3.md).

## Week 10 — Art Direction

### Figure 17 — Week 10 CH01 art direction

![Week 10 CH01 art direction](evidence/week10-art-direction/17-ch01-art-direction.webp)

Surreal academic objects, a warm sunrise and a repeated answer-sheet path establish the visual direction.

### Figure 18 — CH03 Blender Environment Development

![Week 10 CH03 art direction](evidence/week10-art-direction/18-ch03-art-direction.webp)

A ruined clock-city environment explores warm dramatic lighting, broken architecture and time imagery.

### Figure 19 — Week 10 CH02 art direction

![Week 10 CH02 art direction](evidence/week10-art-direction/19-ch02-art-direction.webp)

A watercolor-like countryside with a bicycle and winding road establishes a contrasting visual direction.

### Figure 20 — Week 10 CH04 art direction

![Week 10 CH04 art direction](evidence/week10-art-direction/20-ch04-art-direction.webp)

A dreamlike river, soft light and a boat establish a calm visual direction; this is not evidence of implemented gameplay.

## Week 11 — Development and Scene Integration

### Figure 13 — Week 11 CH01 runtime

![Week 11 CH01 runtime](evidence/week11-development/13-ch01-runtime.webp)

An earlier browser scene shows academic-themed obstacles, narrative text, route progress and a camera framing prompt.

### Figure 14 — CH02 Countryside Gameplay Prototype

![CH02 countryside gameplay prototype](evidence/week11-development/14-ch02-scene-import.webp)

This development screenshot documents the CH02 countryside gameplay prototype within the development environment.

The scene combines a watercolor-inspired landscape with a spatial road environment, wooden pathways, bicycle assets and interactive gameplay controls.

The interface shows the bicycle pickup option, movement instructions, pause and resume controls, and the option to return to the starting point.

The image provides evidence of scene construction, interface implementation and ongoing interaction development. It does not independently verify that all displayed interactions were fully functional.

**Evidence classification:** Development-stage gameplay prototype.

**Archive update:** 9 December 2026. The original screenshot capture date remains unverified.

### Figure 15 — Week 11 CH01 visual development

![Week 11 CH01 visual development](evidence/week11-development/15-ch01-scene-development.webp)

A development scene explores arches, oversized stationery and an exam-paper route.

### Figure 16 — Week 11 CH04 ink landscape

![Week 11 CH04 ink landscape](evidence/week11-development/16-ch04-ink-landscape.webp)

An earlier river visual experiment uses ink-inspired mountains, pavilions and a wooden boat.

## Blender Material and Export Exploration

### Figure 01 — CH04 material audit script

![CH04 material audit script](evidence/technical-exploration/01-ch04-material-audit-script.webp)

Python inspection of used Blender materials and shader node types, developed to investigate export compatibility.

### Figure 02 — CH04 material audit report

![CH04 material audit report](evidence/technical-exploration/02-ch04-material-audit-report.webp)

235 materials classified by the audit: 128 transparent, 83 color ramp, 15 emission, 6 Principled BSDF and 3 other. These are priority-based categories, not counts of confirmed export failures.

### Figure 03 — CH04 batch baking experiment

![CH04 batch baking experiment](evidence/technical-exploration/03-ch04-batch-baking.webp)

The script shows 512-pixel textures, 32 samples and a maximum of 20 candidates per batch, with filtering for shader compatibility. This documents an experiment, not successful conversion of every material.

## Motion Interaction Development and Testing

### Figure 04 — Upper-body detection

![Upper-body detection](evidence/motion-testing/04-ch04-upper-body-detection.webp)

Local CH04 motion test showing tracked upper-body landmarks and a paddle-holding calibration progress bar.

### Figure 05 — Tracking loss and shoulder diagnostics

![Tracking loss and shoulder diagnostics](evidence/motion-testing/05-ch04-shoulder-tracking-loss.webp)

The prototype reports arms not visible, shoulder tilt, recovery phase and stroke count. This records a concrete tracking limitation.

### Figure 06 — Paddle control diagnostics

![Paddle control diagnostics](evidence/motion-testing/06-ch04-paddle-diagnostics.webp)

A further shoulder-based test shows six counted strokes and directional diagnostic values. No recognition accuracy is inferred.

### Figure 07 — CH01 body and fist tracking

![CH01 body and fist tracking](evidence/motion-testing/07-ch01-body-fist-testing.webp)

A development preview displays active body and fist tracking, calibration thresholds and a neutral pose state.

### Figure 08 — CH02 cycling prototype

![CH02 cycling prototype](evidence/motion-testing/08-ch02-cycling-prototype.webp)

A standalone development scene shows cycling, NPC dialogue and route progress. Camera recognition is not visible in this screenshot; CH02 was a narrative transition in the 7 December release and is playable in the latest four-chapter build.

### Figure 09 — CH04 motion tutorial

![CH04 motion tutorial](evidence/motion-testing/09-ch04-motion-tutorial.webp)

An integrated river prototype shows a five-step setup, a three-second left-hand hold, framing guidance and keyboard fallback.

### Figure 12 — CH03 motion tutorial

![CH03 motion tutorial](evidence/motion-testing/12-ch03-motion-tutorial.webp)

The development preview shows hand tracking, open-palm-to-fist instructions, progress feedback and keyboard fallback.

## AI-Assisted Audio Production

### Figure 10 — Easel Studio audio prompt

![Easel Studio audio prompt](evidence/ai-audio-production/10-easel-studio-audio-prompt.webp)

An ambient river soundtrack prompt specifies felt piano, warm pads, glass chimes and approximately 65 BPM. The screenshot documents prompt preparation, not a verified final audio export.

### Figure 11 — ElevenLabs sound effects

![ElevenLabs sound effects](evidence/ai-audio-production/11-elevenlabs-sound-effects.webp)

The sound-effects interface documents a tool used in audio exploration. Final file provenance and applicable usage rights require separate verification.

## Evidence limitations

Images are retained as supplied, including camera previews. Confirm permission from any identifiable people before public publication. No image alone establishes a complete playthrough, a formal user study result, asset licensing, or a reproducible final build. The archive was compiled after the submission deadline and does not change the historical delivery date.
---

## CH04 — From Blender Modelling to Hybrid 2D/3D Gameplay

This supplementary visual record documents the evolution of
Chapter 04 across Weeks 11–13.

The screenshots were consolidated retrospectively on
9 December 2026. They illustrate the development approaches
and visible outcomes rather than controlled performance tests.

### Figure 21 — Week 11: Original Blender Scene Modelling

![Original Blender scene](evidence/ch04-iteration/21-week11-ch04-blender-modelling.webp)

The original environment was developed in Blender using
an ink-inspired landscape, layered mountains, traditional
architecture, hanging scrolls, vegetation and a wooden boat.

The initial approach prioritised a spatially immersive
environment with detailed artistic composition.

### Figure 22 — Week 12: Scene Import and Rendering Issues

![Scene import issues](evidence/ch04-iteration/22-week12-ch04-import-issues.webp)

During browser integration, the imported environment did
not consistently reproduce the intended Blender appearance.

The screenshot illustrates visible rendering discrepancies
while gameplay elements, obstacle warnings and river
navigation were being developed.

The team explored material conversion, lighting,
transparency, texture baking and scene optimisation.

The exact causes of every visible rendering issue were
not independently isolated.

### Figure 23 — Week 12: Experimental Three.js Reconstruction

![Three.js reconstruction](evidence/ch04-iteration/23-week12-ch04-threejs-reconstruction.webp)

An alternative implementation reconstructed the river
environment using simplified Three.js geometry.

This approach supported continued experimentation with
boats, obstacles, navigation and NPC dialogue while
reducing reliance on the original Blender scene.

However, the simplified visual presentation did not
fully satisfy the intended artistic direction.

### Figure 24 — Week 13: Refined Environment and NPC Interaction

![Refined NPC interaction](evidence/ch04-iteration/24-week13-ch04-npc-interaction.webp)

The revised environment combined spatial scene construction
with stylised visual assets.

The screenshot shows the Fox Traveler encounter, illustrated
vegetation, mountain scenery, a paper boat and bilingual
narrative dialogue.

The visual direction was refined to support the chapter's
themes of uncertainty, discovery and acceptance.

### Figure 25 — Week 13: Refined Gameplay Environment

![Refined gameplay environment](evidence/ch04-iteration/25-week13-ch04-gameplay-environment.webp)

The revised river environment incorporates navigable space,
rocks, floating obstacles, flowers, crystals and layered
landscape elements.

The hybrid approach balanced visual presentation,
implementation feasibility and interactive requirements.

The screenshot documents the refined Week 13 development
version. Exact equivalence to the final deployed bundle
has not been independently established.

### Technical Reflection

| Development stage | Approach | Outcome |
| --- | --- | --- |
| Week 11 | Detailed Blender scene modelling | Established the original artistic direction |
| Week 12 | Blender-to-browser integration | Encountered rendering and material discrepancies |
| Week 12 | Simplified Three.js reconstruction | Enabled continued gameplay experimentation |
| Week 13 | Hybrid 2D/3D environment | Refined the visual and interactive experience |

This sequence illustrates how technical constraints
informed design decisions rather than being treated
solely as implementation failures.

See also:

- [Development Progress](PROGRESS.md)
- [Design Decisions and Tutor Feedback](DECISION_LOG.md)
- [Source Code and Technical Delivery](SOURCE_CODE.md)
- [Playtesting and Design Iteration](PLAYTESTING.md)

---

## CH03 — Supplementary Visual Concept

### Figure 26 — After the Fall: Concept Illustration

![CH03 visual concept](evidence/ch03-concept/26-ch03-art-direction.webp)

The illustration communicates the visual direction
of Chapter 03 through ruined architecture,
floating papers, a monumental clock, warm
cinematic lighting and a luminous portal.

It is used in the README chapter art direction
gallery to provide a more consistent presentation
of the four chapter concepts.

The earlier Blender development image remains
preserved as Figure 18 and is also referenced in
[PROGRESS.md](PROGRESS.md).

**Evidence classification:** Supplementary visual
concept illustration, not a screenshot of the
final integrated gameplay.

**Archive date:** 9 December 2026.

The original creation date, production method and
asset-specific provenance require confirmation.

---

## Latest Delivery Context

CH02 is playable in the latest four-chapter build.

The existing 26 development evidence images remain
historical records of visual design and technical exploration.

They are not newly captured screenshots of the latest build.

The separately preserved README cover is a presentation
asset and is not included in the 26-image evidence count.
