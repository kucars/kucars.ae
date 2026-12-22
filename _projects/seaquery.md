---
title: SeaQuery
theme: embodied-ai-collaborative-robotics
order: 9
subtitle: Ask a question about a reef
summary: An AI system that answers plain-language questions about underwater images, using measurements taken from the image itself.
images:
- src: /assets/images/research/perception/seaquery.png
  caption: The same question put to a general AI model (left) and to SeaQuery (right), which adds measurements.
team:
  pi:
    name: Jorge Dias
  co_investigators:
  - name: Rim ElTobgui
  - name: Federico Renda
  - name: Giulia De Masi
---

## Why it matters

General AI models can describe a reef, but not always with numbers a conservation team can use.

## How it works

SeaQuery looks at each image in two ways. One part measures what is there, including coral cover, bleaching and crown-of-thorns starfish. The other reads the image together with the question. The measurements are passed to the language model, so its answer rests on them.

## Recognition

Earlier work from the team, "Vision-Language Models for Underwater Ecological Monitoring", received a Best Paper Award at the IEEE International Workshop on Metrology for the Sea (MetroSea) in Genova, October 2025.
