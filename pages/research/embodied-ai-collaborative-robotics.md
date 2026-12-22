---
title: Embodied AI and Collaborative Robotics
layout: research-theme
theme_slug: embodied-ai-collaborative-robotics
permalink: /research/embodied-ai-collaborative-robotics/
description: "The robot's body and how it senses and interacts: soft robots, humanoids, marine perception, remote touch and neuromorphic computing."
---

A robot's abilities depend on its body as much as its software. We design and model bodies that bend, grasp, walk and swim, and give them the sensing to interact safely with people and objects.

## Soft robotics

A soft robot's shape changes continuously, and those changes influence how it moves and interacts. Research led by Federico Renda combines mathematical models with embedded sensing and experimental robot design, supporting soft and hybrid manipulators, compliant underwater appendages and bio-inspired mobile robots.

### Mechanics that can be used in a controller

Geometric variable-strain models represent bending, twisting, extension and shear along the body, connecting deformation to actuation and external loads. Soft Synergies uses motion data to identify a smaller set of strain patterns for reduced-order models, while analytical derivatives make the dynamics usable in optimisation.

### Knowing the shape of a deformable body

Soft-robot proprioception estimates shape and motion from measurements inside the mechanism. Embedded six-dimensional strain sensing provides local deformation information; a complementary approach combines tendon displacement and actuator-force readings with a mechanical model and nonlinear observer.

### Bio-inspired underwater movement

[ZodiAq](/research/projects/zodiaq/) is an underwater drone with twelve soft arms that spin like the flagella of bacteria. It swims in any direction and crawls over rocks without hard propellers. [Trident](/research/projects/trident/) uses three soft arms both to swim and to hold objects.

<div class="duo">
{% include figure.html src="/assets/images/research/soft-robotics/zodiaq-swimming.jpg" alt="ZodiAq soft underwater drone with twelve blue arms" caption="ZodiAq swimming" %}
{% include figure.html src="/assets/images/research/soft-robotics/trident-swimming.jpg" alt="Trident soft appendage spinning underwater" caption="Trident swimming" %}
</div>

{% include figure.html src="/assets/images/research/marine-robotics/fluid-flagella.jpg" alt="Initial studies of fluid–flagella interaction: simulated vorticity (left) and pressure (right). KUCARS 2026 research portfolio." caption="Initial studies of fluid–flagella interaction: simulated vorticity (left) and pressure (right). KUCARS 2026 research portfolio." class="article-figure theme-figure" %}

### SoRoSim as a shared research tool

SoRoSim provides an open MATLAB toolbox for assembling and simulating soft, rigid and hybrid mechanisms. Its geometric variable-strain framework supports branched and closed-chain structures, actuation and external loading, making models reusable across robot designs and research questions.

## Ocean intervention and cooperative platforms

Handling a rope or contacting a submerged structure requires the robot to control forces while its supporting platform moves. Research on compliant underwater arms, torque control and visual-haptic feedback addresses this interaction; work with Stanford University investigates operator feedback and semi-autonomous underwater handling. The H-SURF programme studies cooperation among five bio-inspired robotic fish with different buoyancy and sensing roles, using acoustic and optical communication.

## Humanoid robotics

KURA, led by Hamad Karki, connects humanoid perception, balance, locomotion and team decision-making through autonomous football. In 2025, KU teams placed second and third in the Humanoid 3-versus-3 and 4-versus-4 leagues at RoboCup Asia-Pacific in Abu Dhabi.

{% include figure.html src="/assets/images/news/kura-football.jpg" alt="Humanoid robots playing three-a-side football" caption="Humanoid three-a-side football in Beijing, 2025." class="article-figure theme-figure" %}

## Perception, marine ecology and human-robot interaction

Research led by Jorge Dias gives robots richer senses and better ways to work with people. It spans artificial perception, marine ecology, remote operation, brain-inspired computing and social robots.

### Mapping coral reefs in 3D

[Semantic 3D reef mapping](/research/projects/semantic-reef-mapping/) turns underwater video into a 3D model of a reef and labels what each part is, such as living coral, dead coral or algae. [ReefSight3D](/research/projects/reefsight3d/) develops this for repeated surveys.

{% include figure.html src="/assets/images/research/perception/reef-steps.jpg" alt="Three steps: a photo of a coral reef, its 3D model, and the same model coloured by type" caption="From left: reef video, 3D model, and the model coloured by type of coral and seabed." class="article-figure theme-figure" %}

### Asking questions about a reef

[SeaQuery](/research/projects/seaquery/) lets a scientist ask about an underwater image in plain language. Its answers draw on measurements taken from the same image, such as how much coral is bleached.

### Seeing and feeling from a distance

[Visual haptics](/research/projects/visual-haptics/) helps people operate robots remotely by sight and touch. With Qatar University, we are developing it for underwater inspection and greenhouse work.

### Teams of underwater robots

[MARVEL](/research/projects/marvel/) and [RoboGenAI](/research/projects/robogenai/) combine several robots with vision and language AI to observe marine habitats over time.

### Neuromorphic computing

Brain-inspired chips and algorithms help robots sense and react using very little power. This work involves Intel and New York University.

### Social robots

We study how robots can adapt to the people they help and understand what those people are doing.

## Selected publications

- [SoRoSim: A MATLAB Toolbox for Hybrid Rigid–Soft Robots Based on the Geometric Variable-Strain Approach](https://doi.org/10.1109/MRA.2022.3202488). *IEEE Robotics & Automation Magazine, 2023*
- [Soft Synergies: Model Order Reduction of Hybrid Soft-Rigid Robots via Optimal Strain Parameterization](https://doi.org/10.1109/TRO.2024.3522182). *IEEE Transactions on Robotics, 2025*
- [Dynamic Shape Estimation of Tendon-Driven Soft Manipulators via Actuation Readings](https://doi.org/10.1109/LRA.2024.3511406). *IEEE Robotics and Automation Letters, 2025*
- [Advancing Soft Robot Proprioception Through 6D Strain Sensors Embedding](https://doi.org/10.1089/soro.2024.0017). *Soft Robotics, 2025*
- [ZodiAq: An Isotropic Flagella-Inspired Soft Underwater Drone for Safe Marine Exploration](https://doi.org/10.1089/soro.2024.0036). *Soft Robotics, 2025*
- [Analytical derivatives of strain-based dynamic model for hybrid soft-rigid robots](https://doi.org/10.1177/02783649251346209). *The International Journal of Robotics Research, 2026 (online 2025)*
- [Underwater Robotic Swarms: Lightweight Visual Tracking and Relative Localization Approach](https://doi.org/10.1109/JOE.2026.3678798). *IEEE Journal of Oceanic Engineering, 2026*
- [NeuroVIO: A Hybrid Neural Network Framework for Multimodal Pose Estimation](https://doi.org/10.1109/JOE.2026.3708049). *IEEE Journal of Oceanic Engineering, 2026*
- [Spiking transformer with learnable threshold mechanism for underwater image dehazing to aid vision-based navigation](https://doi.org/10.1088/2634-4386/ae41e1). *Neuromorphic Computing and Engineering, 2026*
- [A Two-Stage Biologically Inspired Robot Navigation Framework via Reward-Modulated STDP and Obstacle-State Encoding](https://doi.org/10.1109/LRA.2026.3667492). *IEEE Robotics and Automation Letters, 2026*
