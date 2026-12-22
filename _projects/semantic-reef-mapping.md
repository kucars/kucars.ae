---
title: Semantic 3D reef mapping
theme: embodied-ai-collaborative-robotics
order: 8
subtitle: 3D models that know coral from sand
summary: Underwater video becomes a 3D model of a reef in which every part is labelled, so scientists can follow how a reef changes.
images:
- src: /assets/images/research/perception/reef-mapping.jpg
  caption: A coral reef, and its 3D model coloured by type of coral and seabed.
team:
  pi:
    name: Jorge Dias
  co_investigators:
  - name: Vidya Sudevan
  - name: Rim ElTobgui
  - name: Rizwana Kausar
sponsors:
- Dubai Future Foundation
---

## Why it matters

Reef surveys by divers take time and cover small areas. Fish, moving plants and cloudy water make the footage harder to use.

## How it works

1. A remotely operated vehicle films the reef.
2. AI labels each image using 39 seabed classes.
3. Passing objects such as fish and divers can be filtered out.
4. The images are combined into a 3D model, and the labels are carried onto it.

{% include figure.html src="/assets/images/research/perception/reef-steps.jpg" alt="Reef photo, 3D model and labelled 3D model" caption="From left: reef video, 3D model, labelled model." %}

Filtering gives a cleaner model of the coral. Keeping every class shows more of the surrounding habitat.

This work is part of [RoboGenAI](/research/projects/robogenai/).
