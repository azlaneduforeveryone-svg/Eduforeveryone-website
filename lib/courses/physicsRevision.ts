// Cambridge Physics flashcards and mind maps (O Level 5054 and IGCSE 0625).
// SERVER-ONLY. Keyed by IGCSE 0625 topic number.
import type { TopicRevision } from "./oLevelAccountingRevisionTypes";

export const PHYSICS_REVISION: Record<string, TopicRevision> = {
  "1.1": {
    "mindMap": {
      "centre": "Physical quantities and measurement",
      "branches": [
        {
          "label": "Length",
          "items": [
            "Ruler: up to about 1 m",
            "Tape: longer lengths",
            "Eye straight above the scale"
          ]
        },
        {
          "label": "Volume",
          "items": [
            "Measuring cylinder",
            "Bottom of the meniscus",
            "Solids: displacement"
          ]
        },
        {
          "label": "Time",
          "items": [
            "Clock, stopwatch",
            "Light gates for short times",
            "Reaction time about 0.2 s"
          ]
        },
        {
          "label": "Measure many",
          "items": [
            "Time 20 swings, divide by 20",
            "Stack of sheets or coins",
            "Repeat and average"
          ]
        },
        {
          "label": "Extended and O Level",
          "items": [
            "Scalar: size only",
            "Vector: size and direction",
            "Resultant at 90°: Pythagoras and tan"
          ]
        },
        {
          "label": "O Level only",
          "items": [
            "Micrometer to 0.01 mm",
            "Main scale + thimble",
            "Check for zero error"
          ]
        }
      ]
    },
    "flashcards": [
      {
        "front": "What two parts does every measurement need?",
        "back": "A number and a unit."
      },
      {
        "front": "What is parallax error?",
        "back": "A wrong reading caused by looking at a scale from an angle."
      },
      {
        "front": "Where do you read a water level in a measuring cylinder?",
        "back": "At the bottom of the meniscus, with your eye level with it."
      },
      {
        "front": "A pencil goes from 2.0 cm to 14.6 cm on a ruler. How long is it?",
        "back": "12.6 cm"
      },
      {
        "front": "Water rises from 30 cm³ to 42 cm³ when a stone is added. What is the stone's volume?",
        "back": "12 cm³"
      },
      {
        "front": "What is one oscillation of a pendulum?",
        "back": "A full swing from one side to the other and back again."
      },
      {
        "front": "20 oscillations take 32.0 s. What is the period?",
        "back": "1.60 s"
      },
      {
        "front": "Why time 20 oscillations instead of 1?",
        "back": "Your reaction time error is spread over 20 swings, so it becomes very small for each one."
      },
      {
        "front": "500 sheets of paper are 5.0 cm thick. How thick is one sheet?",
        "back": "0.010 cm (0.10 mm)"
      },
      {
        "front": "How many cm³ are in 1 litre?",
        "back": "1000 cm³"
      },
      {
        "front": "(Extended and O Level) What is the difference between a scalar and a vector?",
        "back": "A scalar has size only. A vector has size and direction."
      },
      {
        "front": "(Extended and O Level) Is velocity a scalar or a vector?",
        "back": "A vector."
      },
      {
        "front": "(Extended and O Level) Forces of 3 N east and 4 N north act on a box. What is the resultant?",
        "back": "5 N at 53.1° north of east"
      },
      {
        "front": "(Extended and O Level) What does the prefix µ (micro) mean?",
        "back": "Divide by 1 000 000."
      },
      {
        "front": "(O Level only) A micrometer shows 5.5 mm on the main scale and 28 on the thimble. What is the reading?",
        "back": "5.78 mm"
      },
      {
        "front": "(O Level only) What is a zero error?",
        "back": "A reading that is not zero when the jaws are closed. Subtract it from every reading."
      }
    ]
  }
};

export function getPhysicsRevision(topic: string): TopicRevision | null {
  return PHYSICS_REVISION[topic] ?? null;
}
