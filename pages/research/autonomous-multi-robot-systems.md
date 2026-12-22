---
title: Autonomous and Multi-Robot Systems
layout: research-theme
theme_slug: autonomous-multi-robot-systems
permalink: /research/autonomous-multi-robot-systems/
description: "Control, state estimation, planning and coordination for ground, aerial and underwater vehicles."
---

Autonomous vehicles must interpret their surroundings, estimate where they are, anticipate change and select a motion that stays feasible. We study how vehicles move and work together: low-level control, automatic tuning, state estimation, planning and multi-vehicle coordination, on the ground, in the air and underwater.

{% include figure.html src="/assets/images/research/autonomous-vehicles/av-lab-shuttle.jpg" alt="Autonomous shuttle and research vehicle in the KUCARS vehicle laboratory." caption="Autonomous shuttle and research vehicle in the KUCARS vehicle laboratory." class="article-figure theme-figure" %}

## Understanding roads, terrain and other agents

Camera, LiDAR, radar and inertial measurements give complementary views of the surroundings and the vehicle's own motion. Research connects scene understanding with localisation and mapping, and examines the uncertainty that remains when individual observations are degraded.

EMT provides recorded Gulf traffic for tracking and motion prediction. O2DTD captures desert trails under six lighting conditions; KUAS provides campus-shuttle sensor recordings.

## Coordinating mobile systems

MSAP investigates risk-aware coordination for campus services such as mobility, deliveries and shared monitoring. HARBOT studies hierarchical decisions and compliant manipulation across legged robots and vehicle platforms. Both ask how a team should allocate work when platforms have different abilities and incomplete knowledge. The software portfolio — AVLite, ORBit and Pigeon — connects autonomy development with data handling, risk assessment and coordination.

## Perception and control at racing speed

Autonomous racing compresses the time available for sensing, prediction and control. The KU–Beijing Institute of Technology programme combines high-speed perception with trajectory planning and vehicle dynamics. EagleVision connects LiDAR observations with detection and trajectory prediction across racing data domains. In the second A2RL season, the joint Fly Eagle team placed second in the Silver Race on 15 November 2025 — a time-trial category for the five teams that did not contest the six-car Grand Final.

## Automatic tuning and learning-based flight

Learning-based navigation separates high-level decisions from the controller that stabilises the aircraft. In KUCARS research, reinforcement learning supplies velocity commands while an identified low-level controller executes them. Parameters identified with a neural-network-based modified relay feedback test (DNN-MRFT) allowed a policy trained in simulation to transfer directly to a real drone; real-world experiments reported a 90% success rate for the navigation task.

## Manipulation and cooperation in flight

Grasping, carrying and placing an object change both the mission and the aircraft dynamics. We investigate grippers, compliant mechanisms and coordinated motion for aerial handling, together with formation control, shared sensing and task allocation for drone teams. The maritime challenge programme brought these capabilities together with surface-vessel navigation, target recognition and communication.

## Environmental and agricultural observation

Aerial crop imaging supports the AerialYield programme. Atmospheric work examines how unmanned aircraft can carry sensors, assess suitable operating conditions and support cloud-seeding missions.

## Airframes and safe drone operations

Work on morphing wings and vertical take-off aircraft studies how control can hold performance as the airframe changes. Related research addresses drone traffic management, embedded security and onboard computing for real-time detection.

## Flight facilities and platforms

Indoor instrumentation with motion capture and outdoor netted space support controlled flight, handling and coordination experiments. Platform integration covers Pixhawk-based quadrotors, PX4 and ArduPilot flight-control systems and ROS 2 interfaces.

{% include figure.html src="/assets/images/research/aerial-robotics/flight-facility.jpg" alt="Netted flight facility for controlled aerial robotics experiments." caption="Netted flight facility for controlled aerial robotics experiments." class="article-figure theme-figure" %}

## Selected publications

- [Learning-Based Navigation and Collision Avoidance Through Reinforcement for UAVs](https://doi.org/10.1109/TAES.2023.3294889). *IEEE Transactions on Aerospace and Electronic Systems, 2024, vol. 60, no. 3, pp. 2614–2628*
- [Unmanned aircraft systems for precipitation enhancement: advancements, challenges, and future prospects](https://doi.org/10.1016/j.atmosres.2025.108333). *Atmospheric Research, 2026, review*

Explore publications, software, datasets, and platforms on the dedicated lab site: **[avlab.io](https://avlab.io/)**.

## Software & DevOps

The lab develops three core autonomy stacks for perception, planning, validation, and fleet coordination. Full details are on the [DevOps page](https://avlab.io/2-devops.html).

<div class="devops-stack">
  <article class="devops-item">
    <img src="/assets/images/research/autonomous-vehicles/avlite.png" alt="AVLite logo" width="80" height="80" loading="lazy">
    <div>
      <h3><a href="https://github.com/AV-Lab/avlite" target="_blank" rel="noopener noreferrer">AVLite</a></h3>
      <p>High-level autonomy stack for advanced decision-making, perception, and planning — enabling robust navigation and complex task execution. <a href="https://avlab.io/avlite/" target="_blank" rel="noopener noreferrer">AVLite documentation</a>.</p>
    </div>
  </article>
  <article class="devops-item">
    <img src="/assets/images/research/autonomous-vehicles/orbit.png" alt="ORBit logo" width="80" height="80" loading="lazy">
    <div>
      <h3>ORBit</h3>
      <p>Mid-level autonomy stack focused on real-time risk assessment and high-level plan validation through independent evaluation and agentic verification.</p>
    </div>
  </article>
  <article class="devops-item">
    <img src="/assets/images/research/autonomous-vehicles/pigeon.png" alt="Pigeon logo" width="80" height="80" loading="lazy">
    <div>
      <h3>Pigeon</h3>
      <p>Cloud-based backend for coordination, data management, and multi-agent collaboration — supporting remote monitoring and digital twin integration.</p>
    </div>
  </article>
</div>

<p>Source code and releases are on <a href="https://github.com/AV-Lab" target="_blank" rel="noopener noreferrer">GitHub</a>. The lab fleet includes passenger shuttles and a retrofitted Nissan Leaf equipped with LiDAR and cameras for last-mile mobility and data collection.</p>

## Datasets

Open datasets support autonomous driving research in Gulf urban traffic, high-speed racing, desert off-road navigation, and campus shuttle operation. All datasets are licensed under <a href="https://creativecommons.org/licenses/by-nc-sa/4.0/" target="_blank" rel="noopener noreferrer">CC BY-NC-SA 4.0</a>. Browse and download from the [datasets page](https://avlab.io/1-datasets.html).

<div class="dataset-grid">
  <article class="dataset-card">
    <h3><a href="https://avlab.io/emt-dataset/" target="_blank" rel="noopener noreferrer">Emirates Multi-Task (EMT)</a></h3>
    <p>57 minutes of annotated urban traffic footage from the Gulf Region — pedestrians, cyclists, and seven vehicle classes across dense traffic, rain, and night-time reflections.</p>
  </article>
  <article class="dataset-card">
    <h3><a href="https://avlab.io/EagleVision/" target="_blank" rel="noopener noreferrer">EagleVision</a></h3>
    <p>LiDAR perception benchmark spanning A2RL and Indy Autonomous Challenge data — 28,056 labeled frames for 3D detection and trajectory prediction across three domains.</p>
  </article>
  <article class="dataset-card dataset-card--has-image">
    {% include figure.html src="/assets/images/research/autonomous-vehicles/O2DTD_Dataset_Demo_cropped.webp" alt="O2DTD desert trail detection samples across lighting conditions" %}
    <h3><a href="https://avlab.io/datasets/offroad" target="_blank" rel="noopener noreferrer">Off-Road Open Desert Trail Detection (O2DTD)</a></h3>
    <p>5,045 RGB images for desert freespace detection across six lighting conditions from dawn through night.</p>
  </article>
  <article class="dataset-card dataset-card--has-image">
    {% include figure.html src="/assets/images/research/autonomous-vehicles/KUAS_Dataset_cropped.png" alt="Khalifa University autonomous shuttle sensor layout" %}
    <h3><a href="https://avlab.io/datasets/shuttle" target="_blank" rel="noopener noreferrer">KU Autonomous Shuttle (KUAS)</a></h3>
    <p>~20 minutes of unlabeled multi-sensor data from the SAN Campus shuttle — eight LiDARs, monochrome cameras, IMU, and GPS.</p>
  </article>
</div>
