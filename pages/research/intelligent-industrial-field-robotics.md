---
title: Intelligent Industrial and Field Robotics
layout: research-theme
theme_slug: intelligent-industrial-field-robotics
permalink: /research/intelligent-industrial-field-robotics/
description: "Robots and AI for farms, seas, ports and industrial sites, with compliant hands and wearable devices that assist people."
---

Farms, seas, ports and industrial sites are hard to model and rarely stay the same. We connect sensing, decision-making AI and purpose-built machines so that robots can complete useful tasks there, with partners who know the operating environment.

{% include figure.html src="/assets/images/facilities/agri-robotics-lab.jpg" alt="Mobile robots and crop beds in the Agri-Robotics Lab" caption="Mobile robots in the Agri-Robotics Lab." class="article-figure theme-figure" %}

## Agriculture

Work with Silal connects crop perception with tactile assessment, pollination and greenhouse autonomy.

### Crop perception under greenhouse conditions

{% include figure.html src="/assets/images/research/industrial-robotics/ku-greenhouse.jpg" alt="KU greenhouse research environment." caption="KU greenhouse research environment." class="article-figure theme-figure" %}

Leaves, stems and neighbouring fruit obscure the crop, while illumination and appearance vary as plants grow. KUTomaData and research on convolutional transformers address tomato maturity recognition under these conditions. Mobile manipulation adds the next challenge: positioning a sensor or end effector at a plant without losing the target. The KU–Silal collaboration connects these component methods with greenhouse experimentation and the practical constraints of growers.

### TouchRIPE turns contact into a firmness estimate

TouchRIPE places a vision-based tactile sensor on the thumb. During palpation, deformation of the sensing surface is captured and interpreted by a learned model to estimate fruit firmness, with local processing and a wearable display. The 2025 journal study built a dataset of 530 paired tactile recordings and penetrometer measurements from 106 'Hayward' kiwifruit. A CNN–LSTM model running on the 135 g device reached R² = 0.89, and an on-tree demonstration showed firmness can be assessed without picking the fruit. Validation is specific to kiwifruit; use on other crops has not yet been evaluated. KU launched TouchRIPE publicly at GITEX Global in October 2025.

{% include figure.html src="/assets/images/research/industrial-robotics/touchripe.jpg" alt="TouchRIPE demonstration on a tomato. The published 2025 firmness-estimation study evaluated Hayward kiwifruit." caption="TouchRIPE demonstration on a tomato. The published 2025 firmness-estimation study evaluated Hayward kiwifruit." class="article-figure theme-figure" %}

### Pollination from flower detection to controlled action

Robotic pollination needs the flower's orientation as well as its location. The Air Pollenmatic research combines YOLOv8 detection with perspective-n-point pose estimation, then uses visual feedback to position an airflow end effector on a mobile manipulator. The 2026 study evaluates a complete perception-to-action pipeline in greenhouse experiments. PollenMatic is a separate handheld vibration device for operator-assisted pollination.

{% include figure.html src="/assets/images/research/industrial-robotics/pollenmatic.jpg" alt="PollenMatic handheld pollination device among tomato plants" caption="PollenMatic handheld pollination device in a greenhouse." class="article-figure theme-figure" %}

### Connecting crop observations to decisions

AerialYield is developing fruit detection, counting and ripeness mapping from drone and mobile imagery. PlantAI focuses on crop-health images, disease recognition and severity assessment, with mobile and dashboard interfaces. Language-guided greenhouse work explores how an operator's instructions can be connected to perception and robot actions.

{% include figure.html src="/assets/images/research/industrial-robotics/plantai-dashboard.jpg" alt="PlantAI in development: sampled crop images, a plant-health index and suggested actions presented for grower review. Interface shown is a development prototype." caption="PlantAI in development: sampled crop images, a plant-health index and suggested actions presented for grower review. Interface shown is a development prototype." class="article-figure theme-figure" %}

## Marine monitoring and inspection

Inspection needs both a useful measurement and a repeatable way to obtain it. Our research develops perception and control for ports, aquaculture structures and marine habitats, combining camera, sonar and motion measurements with navigation and mapping. Work with Dubai Future Labs integrates surface and underwater platforms with forward-looking sonar, Doppler velocity measurements, inertial sensing and stereo cameras.

### Surface autonomy from detection to boat following

Marine X connects vessel design, visual target tracking and feedback control, developed through simulation, pool experiments and open-sea trials. A camera-based tracker supplies the target position while the controller regulates the vessel's heading and separation. Subsequent benchmarking compares seven tracking methods and their interaction with control in difficult maritime scenes — target scale changes, camera motion and degraded visibility, including dust-storm conditions.

{% include figure.html src="/assets/images/research/marine-robotics/marine-x-usv.jpg" alt="The KUCARS twin-hull unmanned surface vessel used for Marine X tracking and control trials." caption="The KUCARS twin-hull unmanned surface vessel used for Marine X tracking and control trials." class="article-figure theme-figure" %}

### Active inspection of aquaculture nets

A net-inspection robot must hold a useful viewpoint as well as identify defects. Multi-scale segmentation separates net damage, vegetation and biofouling in underwater images; active-vision control then uses image information to regulate the ROV's distance and orientation relative to the net. Pool and fish-farm experiments connect visual recognition to the camera motion needed for repeatable inspection.

### Coral condition from calibrated observations

Colour is useful in coral assessment only when changes in the image can be separated from changes in the coral. Coral-CRCA combines image preparation, coral segmentation and colour-reference-chart detection to produce a spatial map of bleaching grades and an estimated affected area. The wider coral-monitoring programme, associated with ENEC, connects these observations with robotic surveying.

{% include figure.html src="/assets/images/research/marine-robotics/rov-coral-pool.jpg" alt="A remotely operated vehicle surveys artificial coral targets in the KUCARS test pool — controlled conditions for repeatable underwater imaging." caption="A remotely operated vehicle surveys artificial coral targets in the KUCARS test pool — controlled conditions for repeatable underwater imaging." class="article-figure theme-figure" %}

## Manufacturing and inspection on large structures

Large structures are difficult to bring to a fixed machine. Our industrial robotics programme instead moves the tool to the work site: rail-based parallel mechanisms extend the machining workspace while controlling tool position and orientation. Suction-based climbing robots alternate attachment between supporting pads and a moving mechanism; a published wall-painting prototype demonstrates coordinated attachment, locomotion and tool operation. Magnetic underwater Cling, pipe-wrapping crawlers and cable-driven construction platforms extend the research to different surfaces and tasks.

{% include figure.html src="/assets/images/research/industrial-robotics/rail-milling-platform.jpg" alt="Rail-based parallel-kinematics milling platform in the Advanced Industrial Robotics Lab." caption="Rail-based parallel-kinematics milling platform in the Advanced Industrial Robotics Lab." class="article-figure theme-figure" %}

## Houbara conservation and robotic interaction

HuBot is a remotely operated, bird-inspired platform for structured Houbara interactions, supporting repeatable behavioural research with conservation partners. A separate remotely controlled SC device is being developed for assisted semen collection in breeding research; it is not the same platform as HuBot. Computer vision complements these devices by making field imagery easier to analyse. HBID24K provides 24,318 annotated camera-trap images — 15,070 of Houbara and 9,248 of potential nest intruders — collected between 2011 and 2023 with 14 camera models at breeding sites in Morocco, Kazakhstan and Uzbekistan. Ten object detectors were benchmarked on the 21 annotated classes.

{% include figure.html src="/assets/images/research/industrial-robotics/hubot-houbara.jpg" alt="A Houbara interacts with the bird-inspired HuBot platform during behavioural research." caption="A Houbara interacts with the bird-inspired HuBot platform during behavioural research." class="article-figure theme-figure" %}

## Compliant manipulation and wearable assistance

Compliant hands and grippers use mechanism design and sensing to accommodate object shape and contact. Wearable systems extend this to supernumerary fingers, knee assistance and interfaces for human-guided manipulation. Twisted-string actuation and modular passive-return joints provide one route to compact wearable fingers.

## Field connectivity

Research on wireless and optical communication supports sensing and coordination for robots working beyond conventional networks.

## Selected publications

- [A wearable thumb device for fruit firmness estimation with vision-based tactile sensing](https://doi.org/10.1016/j.compag.2025.110593). *Computers and Electronics in Agriculture, 2025*
- [Tomato maturity recognition with convolutional transformers](https://doi.org/10.1038/s41598-023-50129-w). *Scientific Reports, 2023*
- [YOLOv8-PnP fusion architecture for non-contact robotic pollination: a 6D pose estimation approach for autonomous greenhouse operations](https://doi.org/10.3389/fpls.2026.1771732). *Frontiers in Plant Science, 2026*
- [Marine X: Design and Implementation of Unmanned Surface Vessel for Vision Guided Navigation](https://doi.org/10.1109/ICAR58858.2023.10406475). *ICAR, 2023*
- [Benchmarking Vision-Based Object Tracking for USVs in Complex Maritime Environments](https://doi.org/10.1109/ACCESS.2025.3532299). *IEEE Access, 2025*
- [Aquaculture defects recognition via multi-scale semantic segmentation](https://doi.org/10.1016/j.eswa.2023.121197). *Expert Systems with Applications, 2024*
- [Active vision-based real-time aquaculture net pens inspection using ROV](https://doi.org/10.1038/s41598-025-21083-6). *Scientific Reports, 2025*
- [Coral-CRCA: A Color-Reference Chart Automation algorithm for coral bleaching visualization and severity assessment](https://doi.org/10.1016/j.marpolbul.2026.119384). *Marine Pollution Bulletin, 2026*
- [A Large-scale Suction-based Climbing Parallel Robot for Wall Painting Application](https://doi.org/10.1109/ICRA57147.2024.10610067). *IEEE ICRA, 2024*
- [Design of Robotic Finger Using Twisted String Actuator with Modular Passive Return Rotational Joints: Application to Wearable Sixth Finger](https://doi.org/10.1016/j.mechatronics.2024.103157). *Mechatronics, 2024*
