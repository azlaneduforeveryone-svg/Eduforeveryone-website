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
  },
  "1.2": {
    "mindMap": {
      "centre": "Motion",
      "branches": [
        {
          "label": "Speed",
          "items": [
            "v = s ÷ t, in m/s",
            "km/h ÷ 3.6 = m/s",
            "Average: total distance ÷ total time"
          ]
        },
        {
          "label": "Velocity",
          "items": [
            "Speed in a given direction",
            "A vector",
            "Uses displacement, not distance"
          ]
        },
        {
          "label": "Distance-time graphs",
          "items": [
            "Flat: at rest",
            "Straight slope: constant speed",
            "Gradient = speed"
          ]
        },
        {
          "label": "Speed-time graphs",
          "items": [
            "Flat: constant speed",
            "Sloping: speeding up or slowing down",
            "Area = distance"
          ]
        },
        {
          "label": "Free fall",
          "items": [
            "g is about 9.8 m/s²",
            "Roughly constant near the Earth",
            "Gains 9.8 m/s each second"
          ]
        },
        {
          "label": "Extended and O Level",
          "items": [
            "a = Δv ÷ Δt, in m/s²",
            "Gradient of speed-time = acceleration",
            "Terminal velocity: air resistance = weight"
          ]
        }
      ]
    },
    "flashcards": [
      {
        "front": "What is speed?",
        "back": "Distance travelled per unit time: v = s ÷ t."
      },
      {
        "front": "What is velocity?",
        "back": "Speed in a given direction."
      },
      {
        "front": "A runner covers 100 m in 12.5 s. What is her speed?",
        "back": "8 m/s"
      },
      {
        "front": "Change 72 km/h into m/s.",
        "back": "Divide by 3.6: 20 m/s."
      },
      {
        "front": "How do you find average speed?",
        "back": "Total distance travelled ÷ total time taken, including any stops."
      },
      {
        "front": "What does a flat line on a distance-time graph mean?",
        "back": "The object is at rest."
      },
      {
        "front": "What does a flat line on a speed-time graph mean?",
        "back": "The object is moving at a constant speed."
      },
      {
        "front": "What does the gradient of a distance-time graph give?",
        "back": "The speed."
      },
      {
        "front": "What does the area under a speed-time graph give?",
        "back": "The distance travelled."
      },
      {
        "front": "A car goes from 0 to 20 m/s in 10 s, stays at 20 m/s for 20 s, then stops in 10 s. How far does it go?",
        "back": "100 + 400 + 100 = 600 m"
      },
      {
        "front": "What is the acceleration of free fall near the Earth?",
        "back": "About 9.8 m/s², and roughly constant."
      },
      {
        "front": "(Extended and O Level) What is acceleration?",
        "back": "Change in velocity per unit time: a = Δv ÷ Δt, in m/s²."
      },
      {
        "front": "(Extended and O Level) A cyclist slows from 12 m/s to 0 in 4 s. What is the acceleration?",
        "back": "−3 m/s² (a deceleration of 3 m/s²)."
      },
      {
        "front": "(Extended and O Level) What does the gradient of a speed-time graph give?",
        "back": "The acceleration."
      },
      {
        "front": "(Extended and O Level) How does a speed-time graph show changing acceleration?",
        "back": "The line is a curve instead of a straight line."
      },
      {
        "front": "(Extended and O Level) Why does a skydiver reach terminal velocity?",
        "back": "Air resistance grows with speed until it equals her weight. The resultant force is zero, so she stops accelerating."
      }
    ]
  },
  "1.3": {
    "mindMap": {
      "centre": "Mass and weight",
      "branches": [
        {
          "label": "Mass",
          "items": [
            "Amount of matter",
            "Unit: kg",
            "Same everywhere"
          ]
        },
        {
          "label": "Weight",
          "items": [
            "Gravitational force on a mass",
            "Unit: N",
            "Changes with g"
          ]
        },
        {
          "label": "g = W ÷ m",
          "items": [
            "About 9.8 N/kg on Earth",
            "About 1.6 N/kg on the Moon",
            "Same as acceleration of free fall"
          ]
        },
        {
          "label": "Balances",
          "items": [
            "Beam balance compares masses",
            "Electronic balance reads mass",
            "Force meter reads weight"
          ]
        },
        {
          "label": "Extended and O Level",
          "items": [
            "Gravitational field: region where mass feels a force",
            "Weight is the field's effect on a mass"
          ]
        },
        {
          "label": "O Level only",
          "items": [
            "Inertia: mass resists changes in motion",
            "More mass, harder to start or stop"
          ]
        }
      ]
    },
    "flashcards": [
      {
        "front": "What is mass?",
        "back": "The amount of matter in an object, measured in kg."
      },
      {
        "front": "What is weight?",
        "back": "The gravitational force on an object that has mass, measured in N."
      },
      {
        "front": "What is the equation linking weight, mass and g?",
        "back": "g = W ÷ m, so W = m × g."
      },
      {
        "front": "What is g on Earth?",
        "back": "About 9.8 N/kg, the same number as the acceleration of free fall."
      },
      {
        "front": "A 60 kg astronaut goes to the Moon (g = 1.6 N/kg). What are her mass and weight there?",
        "back": "Mass 60 kg, weight 96 N."
      },
      {
        "front": "A bag weighs 49 N on Earth (g = 9.8 N/kg). What is its mass?",
        "back": "5 kg"
      },
      {
        "front": "Which instrument measures weight in newtons?",
        "back": "A force meter (newton meter)."
      },
      {
        "front": "Why does a beam balance compare masses rather than weights?",
        "back": "Both pans are pulled by the same g, so it gives the same result anywhere, even on the Moon."
      },
      {
        "front": "(Extended and O Level) What is a gravitational field?",
        "back": "A region where a mass feels a gravitational force."
      },
      {
        "front": "(O Level only) What is inertia?",
        "back": "The way mass resists changes in motion."
      }
    ]
  },
  "1.4": {
    "mindMap": {
      "centre": "Density",
      "branches": [
        {
          "label": "ρ = m ÷ V",
          "items": [
            "Mass per unit volume",
            "g/cm³ or kg/m³",
            "× 1000 to go g/cm³ to kg/m³"
          ]
        },
        {
          "label": "Regular solid",
          "items": [
            "Mass on a balance",
            "V = l × w × h",
            "Divide"
          ]
        },
        {
          "label": "Liquid",
          "items": [
            "Weigh empty cylinder",
            "Add liquid, read volume",
            "Mass = full − empty"
          ]
        },
        {
          "label": "Irregular solid",
          "items": [
            "Mass on a balance",
            "Volume by displacement",
            "Must be fully under water"
          ]
        },
        {
          "label": "Floating",
          "items": [
            "Less dense than liquid: floats",
            "More dense: sinks"
          ]
        },
        {
          "label": "IGCSE Extended only",
          "items": [
            "Liquids that do not mix form layers",
            "Least dense on top"
          ]
        }
      ]
    },
    "flashcards": [
      {
        "front": "What is density?",
        "back": "Mass per unit volume: ρ = m ÷ V."
      },
      {
        "front": "What is the density of water?",
        "back": "1.0 g/cm³ = 1000 kg/m³."
      },
      {
        "front": "A block has mass 540 g and volume 200 cm³. Density?",
        "back": "2.7 g/cm³ (aluminium)."
      },
      {
        "front": "How do you find the volume of a stone?",
        "back": "Displacement: the rise in water level when it is fully under water."
      },
      {
        "front": "An empty cylinder is 120 g. With 50 cm³ of oil it is 166 g. Density of the oil?",
        "back": "46 ÷ 50 = 0.92 g/cm³"
      },
      {
        "front": "A stone of mass 36 g raises the water from 30 cm³ to 42 cm³. Density?",
        "back": "36 ÷ 12 = 3.0 g/cm³"
      },
      {
        "front": "How do you change g/cm³ into kg/m³?",
        "back": "Multiply by 1000."
      },
      {
        "front": "When does an object float?",
        "back": "When its density is less than the liquid's density."
      },
      {
        "front": "Why does ice float on water?",
        "back": "Ice (0.92 g/cm³) is less dense than water (1.00 g/cm³)."
      },
      {
        "front": "(IGCSE Extended only) Oil, water and honey are poured into a jar. Which is on top?",
        "back": "Oil, because it is the least dense."
      }
    ]
  },
  "1.5.1": {
    "mindMap": {
      "centre": "Effects of forces",
      "branches": [
        {
          "label": "Shape",
          "items": [
            "Forces stretch, squash, bend",
            "Extension = new length − original",
            "Load-extension graph"
          ]
        },
        {
          "label": "Resultant force",
          "items": [
            "Same direction: add",
            "Opposite: subtract",
            "Give size and direction"
          ]
        },
        {
          "label": "Newton's first law",
          "items": [
            "No resultant: rest or steady velocity",
            "Resultant changes speed or direction"
          ]
        },
        {
          "label": "Friction and drag",
          "items": [
            "Slows motion, causes heating",
            "Drag in liquids",
            "Air resistance in gases"
          ]
        },
        {
          "label": "Extended and O Level",
          "items": [
            "k = F ÷ x (N/m)",
            "Limit of proportionality",
            "F = ma",
            "Circular motion: force to centre"
          ]
        },
        {
          "label": "O Level only",
          "items": [
            "Free-body diagrams",
            "Third law: equal, opposite, same type, different objects",
            "Stopping = thinking + braking"
          ]
        }
      ]
    },
    "flashcards": [
      {
        "front": "What is extension?",
        "back": "Stretched length − original length."
      },
      {
        "front": "What does a straight line through the origin on a load-extension graph show?",
        "back": "Extension is proportional to load."
      },
      {
        "front": "Forces of 300 N left and 250 N right act on a rope. Resultant?",
        "back": "50 N to the left."
      },
      {
        "front": "What happens to an object with no resultant force?",
        "back": "It stays at rest, or keeps moving at a constant speed in a straight line."
      },
      {
        "front": "Name two things a resultant force can change about motion.",
        "back": "Speed and direction."
      },
      {
        "front": "What is friction?",
        "back": "A force between surfaces that slows motion and produces heating."
      },
      {
        "front": "What is air resistance?",
        "back": "Drag (friction) on an object moving through air."
      },
      {
        "front": "(Extended and O Level) A 4.0 N load stretches a spring by 8.0 cm. Spring constant?",
        "back": "4.0 ÷ 0.080 = 50 N/m"
      },
      {
        "front": "(Extended and O Level) What is the limit of proportionality?",
        "back": "The point where the load-extension graph stops being a straight line."
      },
      {
        "front": "(Extended and O Level) A 1200 kg car has a resultant force of 3000 N. Acceleration?",
        "back": "2.5 m/s²"
      },
      {
        "front": "(Extended and O Level) Which way does the force on an object moving in a circle act?",
        "back": "Towards the centre of the circle, at right angles to the motion."
      },
      {
        "front": "(Extended and O Level) What happens to the speed in a circle if the force increases (same mass and radius)?",
        "back": "The speed increases."
      },
      {
        "front": "(O Level only) State Newton's third law.",
        "back": "If A exerts a force on B, B exerts an equal and opposite force of the same type on A."
      },
      {
        "front": "(O Level only) What is stopping distance?",
        "back": "Thinking distance + braking distance."
      },
      {
        "front": "(O Level only) Name two things that increase thinking distance.",
        "back": "Any two: higher speed, tiredness, alcohol, drugs, distractions."
      }
    ]
  },
  "1.5.2": {
    "mindMap": {
      "centre": "Turning effect of forces",
      "branches": [
        {
          "label": "Moment",
          "items": [
            "Turning effect of a force",
            "Force × perpendicular distance",
            "Unit: N m"
          ]
        },
        {
          "label": "Examples",
          "items": [
            "Door handle far from hinges",
            "Long spanner",
            "See-saw"
          ]
        },
        {
          "label": "Principle of moments",
          "items": [
            "Clockwise = anticlockwise",
            "Heavier person sits closer"
          ]
        },
        {
          "label": "Equilibrium",
          "items": [
            "No resultant force",
            "No resultant moment"
          ]
        },
        {
          "label": "Extended and O Level",
          "items": [
            "Add all moments on each side",
            "Metre rule experiment"
          ]
        }
      ]
    },
    "flashcards": [
      {
        "front": "What is a moment?",
        "back": "The turning effect of a force."
      },
      {
        "front": "How do you calculate a moment?",
        "back": "Force × perpendicular distance from the pivot."
      },
      {
        "front": "What is the unit of moment?",
        "back": "N m (newton metre)."
      },
      {
        "front": "20 N acts 0.25 m from a nut. Moment?",
        "back": "5 N m"
      },
      {
        "front": "Why are door handles far from the hinges?",
        "back": "A bigger distance gives a bigger moment for the same force, so the door is easier to open."
      },
      {
        "front": "State the principle of moments.",
        "back": "For a balanced object, total clockwise moment = total anticlockwise moment."
      },
      {
        "front": "A 300 N child sits 2.0 m from the pivot. Where must a 400 N child sit to balance?",
        "back": "1.5 m on the other side."
      },
      {
        "front": "What two conditions mean an object is in equilibrium?",
        "back": "No resultant force and no resultant moment."
      },
      {
        "front": "(Extended and O Level) 200 N at 1.5 m and 100 N at 0.5 m balance 250 N on the other side. Distance?",
        "back": "350 ÷ 250 = 1.4 m"
      },
      {
        "front": "(Extended and O Level) Why balance the metre rule at its centre first?",
        "back": "So its own weight has no moment about the pivot."
      }
    ]
  },
  "1.5.3": {
    "mindMap": {
      "centre": "Centre of gravity",
      "branches": [
        {
          "label": "Centre of gravity",
          "items": [
            "Where the weight seems to act",
            "Middle of a ruler",
            "Can be in empty space (ring)"
          ]
        },
        {
          "label": "Plumb line method",
          "items": [
            "Card swings freely on a pin",
            "Draw line along plumb line",
            "Repeat: lines cross at C of G"
          ]
        },
        {
          "label": "Stability",
          "items": [
            "Low centre of gravity",
            "Wide base",
            "Topples when weight acts outside base"
          ]
        }
      ]
    },
    "flashcards": [
      {
        "front": "What is the centre of gravity?",
        "back": "The point through which the whole weight of an object seems to act."
      },
      {
        "front": "Where is the centre of gravity of a uniform ruler?",
        "back": "In the middle."
      },
      {
        "front": "Can the centre of gravity be outside the material?",
        "back": "Yes, for a ring it is in the empty centre."
      },
      {
        "front": "How do you find the centre of gravity of an odd-shaped card?",
        "back": "Hang it from a pin with a plumb line, draw the line, repeat from another hole. The lines cross at the centre of gravity."
      },
      {
        "front": "Why must the card swing freely?",
        "back": "So it comes to rest with its centre of gravity directly below the pin."
      },
      {
        "front": "When does a tilted object topple?",
        "back": "When the line of its weight falls outside its base."
      },
      {
        "front": "Name two ways to make an object more stable.",
        "back": "Lower its centre of gravity and widen its base."
      },
      {
        "front": "Why are racing cars low and wide?",
        "back": "A low centre of gravity and a wide base make them hard to tip over."
      }
    ]
  },
  "1.6": {
    "mindMap": {
      "centre": "Momentum",
      "branches": [
        {
          "label": "p = mv",
          "items": [
            "Unit: kg m/s",
            "A vector: has direction",
            "Choose a positive direction"
          ]
        },
        {
          "label": "Conservation",
          "items": [
            "Total before = total after",
            "Collisions: add masses if they stick",
            "Explosions: total stays 0"
          ]
        },
        {
          "label": "Impulse",
          "items": [
            "FΔt = Δ(mv)",
            "Unit: N s"
          ]
        },
        {
          "label": "F = Δp ÷ Δt",
          "items": [
            "Longer time, smaller force",
            "Airbags, crumple zones, seat belts",
            "Bend knees when landing"
          ]
        }
      ]
    },
    "flashcards": [
      {
        "front": "What is momentum?",
        "back": "Mass × velocity: p = mv, in kg m/s."
      },
      {
        "front": "Find the momentum of a 1200 kg car at 15 m/s.",
        "back": "18 000 kg m/s"
      },
      {
        "front": "State the principle of conservation of momentum.",
        "back": "In a collision or explosion, total momentum before = total momentum after (if no outside force acts)."
      },
      {
        "front": "A 2 kg trolley at 3 m/s hits a 1 kg trolley at rest. They stick. Velocity after?",
        "back": "6 ÷ 3 = 2 m/s"
      },
      {
        "front": "Why does a gun recoil?",
        "back": "Total momentum is zero before and after, so the gun moves backwards as the bullet moves forwards."
      },
      {
        "front": "What is impulse?",
        "back": "Force × time it acts = change in momentum, in N s."
      },
      {
        "front": "A 0.06 kg ball goes from 0 to 50 m/s in 0.005 s. Average force?",
        "back": "3 ÷ 0.005 = 600 N"
      },
      {
        "front": "How does an airbag reduce injury?",
        "back": "It makes the stop take longer. Same change in momentum, so a smaller force (F = Δp ÷ Δt)."
      }
    ]
  },
  "1.7.1": {
    "mindMap": {
      "centre": "Energy",
      "branches": [
        {
          "label": "Stores",
          "items": [
            "Kinetic, gravitational potential, chemical",
            "Elastic, nuclear, electrostatic",
            "Internal (thermal)"
          ]
        },
        {
          "label": "Transfers",
          "items": [
            "Mechanical work",
            "Electrical work",
            "Heating",
            "Waves"
          ]
        },
        {
          "label": "Conservation",
          "items": [
            "Never made or destroyed",
            "Wasted energy heats the surroundings"
          ]
        },
        {
          "label": "Extended and O Level",
          "items": [
            "Eₖ = ½mv²",
            "ΔEₚ = mgΔh",
            "Sankey: arrow width = energy"
          ]
        }
      ]
    },
    "flashcards": [
      {
        "front": "Name the seven energy stores.",
        "back": "Kinetic, gravitational potential, chemical, elastic (strain), nuclear, electrostatic, internal (thermal)."
      },
      {
        "front": "Name the four ways energy is transferred.",
        "back": "Mechanical work, electrical work, heating, and waves (electromagnetic, sound and others)."
      },
      {
        "front": "State the principle of conservation of energy.",
        "back": "Energy cannot be created or destroyed, only transferred between stores."
      },
      {
        "front": "What happens to energy when a car brakes?",
        "back": "Kinetic store to the internal store of the brakes, by friction (mechanical work)."
      },
      {
        "front": "(Extended and O Level) Kinetic energy of a 1000 kg car at 20 m/s?",
        "back": "½ × 1000 × 20² = 200 000 J"
      },
      {
        "front": "(Extended and O Level) Energy gained by a 50 kg student climbing 3.0 m? (g = 9.8 N/kg)",
        "back": "1470 J"
      },
      {
        "front": "(Extended and O Level) What happens to kinetic energy if speed doubles?",
        "back": "It becomes four times bigger."
      },
      {
        "front": "(Extended and O Level) What does the width of a Sankey arrow show?",
        "back": "How much energy it carries."
      }
    ]
  },
  "1.7.2": {
    "mindMap": {
      "centre": "Work",
      "branches": [
        {
          "label": "Work",
          "items": [
            "Work done = energy transferred",
            "Force must move the object"
          ]
        },
        {
          "label": "W = Fd",
          "items": [
            "Unit: J (= N m)",
            "d in direction of force"
          ]
        },
        {
          "label": "Electrical work",
          "items": [
            "Done by a current",
            "Also transfers energy"
          ]
        }
      ]
    },
    "flashcards": [
      {
        "front": "What is work done equal to?",
        "back": "The energy transferred."
      },
      {
        "front": "Give the equation for mechanical work.",
        "back": "W = F × d"
      },
      {
        "front": "A 50 N push moves a box 4.0 m. Work done?",
        "back": "200 J"
      },
      {
        "front": "Lifting a 20 N bag 0.8 m: work done?",
        "back": "16 J"
      },
      {
        "front": "You push a wall that does not move. How much work do you do on it?",
        "back": "None, because the wall does not move."
      },
      {
        "front": "A crane does 60 000 J lifting a load 15 m. Force?",
        "back": "4000 N"
      }
    ]
  },
  "1.7.3": {
    "mindMap": {
      "centre": "Energy resources",
      "branches": [
        {
          "label": "Power station",
          "items": [
            "Boiler: water to steam",
            "Turbine: spun by steam",
            "Generator: makes electricity"
          ]
        },
        {
          "label": "Non-renewable",
          "items": [
            "Coal, oil, gas",
            "Nuclear (uranium)"
          ]
        },
        {
          "label": "Renewable",
          "items": [
            "Wind, solar, hydro",
            "Tides, waves, geothermal",
            "Biofuels"
          ]
        },
        {
          "label": "Compare by",
          "items": [
            "Renewability, availability",
            "Reliability, scale",
            "Environmental impact"
          ]
        },
        {
          "label": "Extended and O Level",
          "items": [
            "Efficiency = useful out ÷ total in × 100%",
            "Energy or power"
          ]
        },
        {
          "label": "Extended only",
          "items": [
            "Sun is the source of most resources",
            "Not geothermal, nuclear, tidal",
            "Fusion in the Sun"
          ]
        }
      ]
    },
    "flashcards": [
      {
        "front": "Put in order: generator, boiler, turbine.",
        "back": "Boiler, turbine, generator."
      },
      {
        "front": "Name three non-renewable energy resources.",
        "back": "Any three: coal, oil, natural gas, nuclear fuel."
      },
      {
        "front": "What is the difference between solar cells and solar panels?",
        "back": "Solar cells make electricity from light. Solar panels heat water."
      },
      {
        "front": "Give one disadvantage of wind power.",
        "back": "Unreliable: no electricity when the wind does not blow (also noisy, spoils views)."
      },
      {
        "front": "Give one disadvantage of nuclear power.",
        "back": "Radioactive waste stays dangerous for thousands of years (also risk of accidents)."
      },
      {
        "front": "Give one disadvantage of fossil fuels.",
        "back": "Burning them releases carbon dioxide, which adds to climate change."
      },
      {
        "front": "What does efficiency tell you?",
        "back": "What fraction of the energy put in comes out as useful energy."
      },
      {
        "front": "(Extended and O Level) A motor takes in 500 J and gives 400 J useful. Efficiency?",
        "back": "80%"
      },
      {
        "front": "(Extended and O Level) Can efficiency be more than 100%?",
        "back": "No."
      },
      {
        "front": "(Extended only) Which three resources do not get their energy from the Sun?",
        "back": "Geothermal, nuclear and tidal."
      },
      {
        "front": "(Extended only) How does the Sun release energy?",
        "back": "Nuclear fusion: small nuclei join to make bigger ones."
      }
    ]
  },
  "1.7.4": {
    "mindMap": {
      "centre": "Power",
      "branches": [
        {
          "label": "Power",
          "items": [
            "Work done per unit time",
            "Energy transferred per unit time"
          ]
        },
        {
          "label": "Equations",
          "items": [
            "P = W ÷ t",
            "P = ΔE ÷ t"
          ]
        },
        {
          "label": "Units",
          "items": [
            "Watt: 1 J per second",
            "1 kW = 1000 W",
            "Time in seconds"
          ]
        }
      ]
    },
    "flashcards": [
      {
        "front": "What is power?",
        "back": "Work done per unit time, or energy transferred per unit time."
      },
      {
        "front": "What is 1 watt?",
        "back": "1 joule per second."
      },
      {
        "front": "A 600 N student climbs 5.0 m in 10 s. Power?",
        "back": "3000 J ÷ 10 s = 300 W"
      },
      {
        "front": "How much energy does a 2000 W kettle transfer in 2 minutes?",
        "back": "2000 × 120 = 240 000 J"
      },
      {
        "front": "Two students do the same work, one faster. Who has more power?",
        "back": "The faster one."
      },
      {
        "front": "A lift motor does 45 000 J in 15 s. Power?",
        "back": "3000 W"
      }
    ]
  },
  "1.8": {
    "mindMap": {
      "centre": "Pressure",
      "branches": [
        {
          "label": "p = F ÷ A",
          "items": [
            "Unit: Pa = N/m²",
            "Area in m²"
          ]
        },
        {
          "label": "High pressure",
          "items": [
            "Small area",
            "Knife, needle, studs"
          ]
        },
        {
          "label": "Low pressure",
          "items": [
            "Large area",
            "Snowshoes, tractor tyres, camel feet"
          ]
        },
        {
          "label": "Liquids",
          "items": [
            "More pressure deeper",
            "More pressure in denser liquid",
            "Dams thicker at the bottom"
          ]
        },
        {
          "label": "Extended and O Level",
          "items": [
            "Δp = ρgΔh",
            "ρ in kg/m³"
          ]
        },
        {
          "label": "O Level only",
          "items": [
            "Acts at right angles to surfaces",
            "Barometer: 760 mm of mercury"
          ]
        }
      ]
    },
    "flashcards": [
      {
        "front": "What is pressure?",
        "back": "Force per unit area: p = F ÷ A."
      },
      {
        "front": "What is the unit of pressure?",
        "back": "The pascal (Pa), which is 1 N/m²."
      },
      {
        "front": "A 20 N brick rests on 0.020 m². Pressure?",
        "back": "1000 Pa"
      },
      {
        "front": "Why do snowshoes stop you sinking?",
        "back": "They spread your weight over a bigger area, so the pressure is smaller."
      },
      {
        "front": "Why is a knife sharp?",
        "back": "A small area gives a big pressure for the same force."
      },
      {
        "front": "How does liquid pressure change with depth?",
        "back": "It increases with depth."
      },
      {
        "front": "Why are dams thicker at the bottom?",
        "back": "Water pressure is greatest at the bottom."
      },
      {
        "front": "(Extended and O Level) Extra pressure 10 m under water (ρ = 1000 kg/m³, g = 9.8 N/kg)?",
        "back": "98 000 Pa"
      },
      {
        "front": "(O Level only) In which direction does fluid pressure act on a surface?",
        "back": "At right angles to the surface."
      },
      {
        "front": "(O Level only) What does the height of a mercury barometer column measure?",
        "back": "Atmospheric pressure (about 760 mm at sea level)."
      }
    ]
  },
  "2.1.1": {
    "mindMap": {
      "centre": "States of matter",
      "branches": [
        {
          "label": "Solid",
          "items": [
            "Fixed shape and volume",
            "Cannot flow",
            "Hardly compresses"
          ]
        },
        {
          "label": "Liquid",
          "items": [
            "Fixed volume",
            "Takes container's shape",
            "Flows"
          ]
        },
        {
          "label": "Gas",
          "items": [
            "Fills container",
            "Flows",
            "Easy to compress"
          ]
        },
        {
          "label": "Changes of state",
          "items": [
            "Melting and freezing",
            "Boiling, evaporation",
            "Condensation"
          ]
        }
      ]
    },
    "flashcards": [
      {
        "front": "Name one property of a liquid that a solid does not have.",
        "back": "It can flow (or it takes the shape of its container)."
      },
      {
        "front": "Which state can be compressed easily?",
        "back": "Gas."
      },
      {
        "front": "What is the change from liquid to solid called?",
        "back": "Freezing (solidification)."
      },
      {
        "front": "What is the change from gas to liquid called?",
        "back": "Condensation."
      },
      {
        "front": "What is the difference between boiling and evaporation in where it happens?",
        "back": "Boiling happens all through the liquid; evaporation only at the surface."
      },
      {
        "front": "Is the white cloud above a kettle steam?",
        "back": "No. Steam is invisible; the cloud is tiny drops of condensed water."
      }
    ]
  },
  "2.1.2": {
    "mindMap": {
      "centre": "Particle model",
      "branches": [
        {
          "label": "Solid",
          "items": [
            "Regular, touching",
            "Vibrate in place"
          ]
        },
        {
          "label": "Liquid",
          "items": [
            "Close, jumbled",
            "Slide past each other"
          ]
        },
        {
          "label": "Gas",
          "items": [
            "Far apart",
            "Fast, random"
          ]
        },
        {
          "label": "Temperature",
          "items": [
            "Hotter: faster particles",
            "Absolute zero −273 °C"
          ]
        },
        {
          "label": "Gas pressure",
          "items": [
            "Particles hit walls",
            "Force per unit area"
          ]
        },
        {
          "label": "IGCSE only",
          "items": [
            "Brownian motion",
            "Smoke specks jiggle",
            "Evidence for moving particles"
          ]
        }
      ]
    },
    "flashcards": [
      {
        "front": "Describe the arrangement and motion of particles in a solid.",
        "back": "Regular pattern, touching, vibrating about fixed positions."
      },
      {
        "front": "Describe the particles in a gas.",
        "back": "Far apart, moving fast in straight lines in random directions."
      },
      {
        "front": "What happens to particles when the temperature rises?",
        "back": "They move faster: more kinetic energy."
      },
      {
        "front": "What is absolute zero?",
        "back": "−273 °C, the lowest possible temperature, where particles have the least kinetic energy."
      },
      {
        "front": "How does a gas make pressure?",
        "back": "Its particles collide with the walls, exerting a force on them."
      },
      {
        "front": "(Extended and O Level) Why does a solid keep its shape?",
        "back": "Strong forces between particles hold them in fixed positions."
      },
      {
        "front": "(Extended and O Level) Why is a gas easy to compress?",
        "back": "The particles are far apart, with lots of empty space between them."
      },
      {
        "front": "(IGCSE only) What is Brownian motion?",
        "back": "The random movement of microscopic particles (like smoke) caused by collisions with fast-moving molecules."
      },
      {
        "front": "(IGCSE only) What does Brownian motion show?",
        "back": "That air or water molecules are moving fast and at random: evidence for the kinetic particle model."
      }
    ]
  },
  "2.1.3": {
    "mindMap": {
      "centre": "Gases and the absolute scale of temperature",
      "branches": [
        {
          "label": "Heat at constant volume",
          "items": [
            "Faster particles",
            "More, harder collisions",
            "Pressure rises"
          ]
        },
        {
          "label": "Squash at constant temperature",
          "items": [
            "Same speed",
            "More collisions per second",
            "Pressure rises"
          ]
        },
        {
          "label": "Kelvin",
          "items": [
            "T = θ + 273",
            "0 K = −273 °C",
            "Never negative"
          ]
        },
        {
          "label": "Extended and O Level",
          "items": [
            "p₁V₁ = p₂V₂",
            "Constant temperature only",
            "Graph is a curve"
          ]
        },
        {
          "label": "O Level only",
          "items": [
            "Heat at constant pressure",
            "Volume increases"
          ]
        }
      ]
    },
    "flashcards": [
      {
        "front": "Why does the pressure of a gas rise when heated in a sealed rigid can?",
        "back": "Particles move faster, hitting the walls more often and harder."
      },
      {
        "front": "Why does the pressure rise when a gas is squashed at constant temperature?",
        "back": "The same particles hit the walls more often in the smaller space."
      },
      {
        "front": "Change 27 °C to kelvin.",
        "back": "300 K"
      },
      {
        "front": "Change 350 K to °C.",
        "back": "77 °C"
      },
      {
        "front": "What is absolute zero in kelvin?",
        "back": "0 K"
      },
      {
        "front": "(Extended and O Level) 60 cm³ of gas at 100 kPa is squashed to 20 cm³ at constant temperature. New pressure?",
        "back": "300 kPa"
      },
      {
        "front": "(Extended and O Level) What shape is a graph of pressure against volume at constant temperature?",
        "back": "A curve that falls as volume increases (not a straight line)."
      },
      {
        "front": "(O Level only) What happens to the volume of a gas heated at constant pressure?",
        "back": "It increases."
      }
    ]
  },
  "2.2.1": {
    "mindMap": {
      "centre": "Thermal expansion",
      "branches": [
        {
          "label": "Expansion",
          "items": [
            "Solids least",
            "Liquids more",
            "Gases most"
          ]
        },
        {
          "label": "Problems",
          "items": [
            "Bridges need gaps",
            "Cables sag in summer",
            "Thick glass cracks"
          ]
        },
        {
          "label": "Uses",
          "items": [
            "Liquid-in-glass thermometer",
            "Loosening jar lids"
          ]
        },
        {
          "label": "Extended and O Level",
          "items": [
            "Particles vibrate more",
            "Move further apart",
            "Particles do not grow"
          ]
        }
      ]
    },
    "flashcards": [
      {
        "front": "Which expands most when heated: solid, liquid or gas?",
        "back": "Gas."
      },
      {
        "front": "Why do bridges have expansion gaps?",
        "back": "So they can expand on hot days without buckling or cracking."
      },
      {
        "front": "Why are power cables hung with slack?",
        "back": "So they do not snap when they contract in cold weather."
      },
      {
        "front": "How does a liquid-in-glass thermometer work?",
        "back": "The liquid in the bulb expands when heated and rises up a thin tube."
      },
      {
        "front": "Why is the tube of a thermometer very thin?",
        "back": "A small expansion makes the thread move a long way, so it is more sensitive."
      },
      {
        "front": "(Extended and O Level) Explain expansion using particles.",
        "back": "Particles gain kinetic energy, vibrate or move more, and move further apart."
      },
      {
        "front": "(Extended and O Level) Do particles get bigger when heated?",
        "back": "No. The spaces between them get bigger."
      }
    ]
  },
  "2.2.2": {
    "mindMap": {
      "centre": "Specific heat capacity",
      "branches": [
        {
          "label": "Internal energy",
          "items": [
            "Total energy of particles",
            "Rises with temperature"
          ]
        },
        {
          "label": "Extended and O Level",
          "items": [
            "c = ΔE ÷ (mΔθ)",
            "Water: 4200 J/(kg °C)",
            "High c: slow to warm"
          ]
        },
        {
          "label": "Experiment",
          "items": [
            "Mass, power, time",
            "Insulate, stir liquids",
            "ΔE = power × time"
          ]
        }
      ]
    },
    "flashcards": [
      {
        "front": "What happens to internal energy when temperature rises?",
        "back": "It increases."
      },
      {
        "front": "(Extended and O Level) What does a temperature rise mean for the particles?",
        "back": "Their average kinetic energy increases."
      },
      {
        "front": "(Extended and O Level) Define specific heat capacity.",
        "back": "The energy needed per unit mass per unit temperature increase."
      },
      {
        "front": "(Extended and O Level) Energy to heat 0.50 kg of water from 20 °C to 100 °C? (c = 4200)",
        "back": "168 000 J"
      },
      {
        "front": "(Extended and O Level) A 50 W heater runs for 270 s, warming 1.0 kg by 15.0 °C. c?",
        "back": "900 J/(kg °C)"
      },
      {
        "front": "(Extended and O Level) Why is a measured c often too high?",
        "back": "Energy is lost to the surroundings, so the temperature rise is smaller."
      },
      {
        "front": "(Extended and O Level) Why does sand get hotter than the sea on a sunny day?",
        "back": "Water has a much higher specific heat capacity."
      }
    ]
  },
  "2.2.3": {
    "mindMap": {
      "centre": "Melting, boiling and evaporation",
      "branches": [
        {
          "label": "Changing state",
          "items": [
            "Energy in, no temperature change",
            "Water: 0 °C and 100 °C"
          ]
        },
        {
          "label": "Evaporation",
          "items": [
            "Fastest particles escape",
            "Any temperature",
            "Liquid cools"
          ]
        },
        {
          "label": "Extended and O Level",
          "items": [
            "Boiling: all through, at boiling point",
            "Faster: hotter, bigger area, moving air"
          ]
        },
        {
          "label": "O Level only",
          "items": [
            "Latent heat",
            "Breaks forces between particles"
          ]
        }
      ]
    },
    "flashcards": [
      {
        "front": "What happens to temperature while ice melts?",
        "back": "It stays at 0 °C."
      },
      {
        "front": "What are the melting and boiling points of water?",
        "back": "0 °C and 100 °C at standard atmospheric pressure."
      },
      {
        "front": "Describe evaporation.",
        "back": "The more energetic particles escape from the surface of a liquid."
      },
      {
        "front": "Why does evaporation cool a liquid?",
        "back": "The fastest particles leave, so the average kinetic energy of those left falls."
      },
      {
        "front": "Describe condensation in terms of particles.",
        "back": "Gas particles lose energy, slow down and come close together to form a liquid."
      },
      {
        "front": "(Extended and O Level) Give two differences between boiling and evaporation.",
        "back": "Boiling is all through the liquid at the boiling point; evaporation is at the surface at any temperature."
      },
      {
        "front": "(Extended and O Level) Name three things that speed up evaporation.",
        "back": "Higher temperature, larger surface area, air moving over the surface."
      },
      {
        "front": "(O Level only) What is latent heat?",
        "back": "Energy taken in or given out during a change of state, with no temperature change."
      },
      {
        "front": "(O Level only) Why is a steam burn worse than a boiling water burn?",
        "back": "Steam also gives out latent heat when it condenses on the skin."
      }
    ]
  },
  "2.3.1": {
    "mindMap": {
      "centre": "Conduction",
      "branches": [
        {
          "label": "Good conductors",
          "items": [
            "Metals: copper, aluminium",
            "Energy passes quickly"
          ]
        },
        {
          "label": "Insulators",
          "items": [
            "Wood, plastic, glass",
            "Still air, most liquids"
          ]
        },
        {
          "label": "Experiment",
          "items": [
            "Rods with wax",
            "Same length and thickness",
            "Best conductor melts wax first"
          ]
        },
        {
          "label": "Extended and O Level",
          "items": [
            "Lattice vibrations in all solids",
            "Free electrons in metals"
          ]
        },
        {
          "label": "Extended only",
          "items": [
            "Gases: particles far apart",
            "Glass, brick: in between"
          ]
        }
      ]
    },
    "flashcards": [
      {
        "front": "What is conduction?",
        "back": "Thermal energy passing through a material from particle to particle, without the material moving."
      },
      {
        "front": "Name a good thermal conductor and an insulator.",
        "back": "Copper (or any metal); wood, plastic or air."
      },
      {
        "front": "Why are pan handles plastic?",
        "back": "Plastic is an insulator, so the handle stays cool."
      },
      {
        "front": "How can you compare conductors using wax?",
        "back": "Put wax on the ends of equal rods in hot water; the wax melts first on the best conductor."
      },
      {
        "front": "(Extended and O Level) How does conduction happen in all solids?",
        "back": "Hot particles vibrate more and pass energy to their neighbours through the lattice."
      },
      {
        "front": "(Extended and O Level) Why are metals the best conductors?",
        "back": "They have free electrons that move fast and carry energy quickly."
      },
      {
        "front": "(Extended only) Why do gases conduct badly?",
        "back": "Their particles are far apart, so they collide and pass on energy rarely."
      }
    ]
  },
  "2.3.2": {
    "mindMap": {
      "centre": "Convection",
      "branches": [
        {
          "label": "Where",
          "items": [
            "Liquids and gases only",
            "The fluid moves"
          ]
        },
        {
          "label": "How",
          "items": [
            "Heated fluid expands",
            "Less dense, rises",
            "Cooler fluid sinks"
          ]
        },
        {
          "label": "Experiments",
          "items": [
            "Purple crystal in water",
            "Smoke above a heater"
          ]
        },
        {
          "label": "Examples",
          "items": [
            "Heaters low, coolers high",
            "Kettle element at bottom",
            "Sea breeze"
          ]
        }
      ]
    },
    "flashcards": [
      {
        "front": "What is convection?",
        "back": "Thermal energy carried by a moving liquid or gas."
      },
      {
        "front": "Why can convection not happen in solids?",
        "back": "The particles cannot move around."
      },
      {
        "front": "Why does warm air rise?",
        "back": "It expands, so it is less dense than the cooler air around it."
      },
      {
        "front": "What is a convection current?",
        "back": "The circular flow of a fluid: warm fluid rises, cooler fluid sinks to replace it."
      },
      {
        "front": "How can you show convection in water?",
        "back": "Heat water gently under a purple crystal and watch the colour rise, spread and sink."
      },
      {
        "front": "Why is a kettle's heating element at the bottom?",
        "back": "So heated water rises and convection currents heat all the water."
      }
    ]
  },
  "2.3.3": {
    "mindMap": {
      "centre": "Radiation",
      "branches": [
        {
          "label": "Thermal radiation",
          "items": [
            "Infrared waves",
            "All objects emit it",
            "Needs no medium"
          ]
        },
        {
          "label": "Dull black",
          "items": [
            "Best emitter",
            "Best absorber"
          ]
        },
        {
          "label": "Shiny white or silver",
          "items": [
            "Best reflector",
            "Worst emitter and absorber"
          ]
        },
        {
          "label": "Extended and O Level",
          "items": [
            "Leslie's cube for emitters",
            "Pin and wax plates for absorbers",
            "Hotter and bigger area: emits faster"
          ]
        },
        {
          "label": "Extended only",
          "items": [
            "Constant temperature: energy in = out",
            "Earth's temperature: balance"
          ]
        }
      ]
    },
    "flashcards": [
      {
        "front": "What is thermal radiation?",
        "back": "Infrared radiation."
      },
      {
        "front": "Can thermal radiation travel through a vacuum?",
        "back": "Yes, it needs no medium."
      },
      {
        "front": "Which surface is the best emitter and absorber?",
        "back": "Dull black."
      },
      {
        "front": "Which surface is the best reflector of infrared?",
        "back": "Shiny white or silver."
      },
      {
        "front": "Why are houses in hot countries often painted white?",
        "back": "White reflects infrared, so the house stays cooler."
      },
      {
        "front": "(Extended and O Level) How do you compare emitters?",
        "back": "Leslie's cube of hot water with different faces, and an infrared detector the same distance from each."
      },
      {
        "front": "(Extended and O Level) Name two things that make an object emit radiation faster.",
        "back": "Higher surface temperature and larger surface area."
      },
      {
        "front": "(Extended only) When does an object stay at a constant temperature?",
        "back": "When it loses energy at the same rate as it receives it."
      },
      {
        "front": "(Extended only) What controls the Earth's temperature?",
        "back": "The balance between incoming radiation and radiation emitted from the Earth's surface."
      }
    ]
  },
  "2.3.4": {
    "mindMap": {
      "centre": "Consequences of thermal energy transfer",
      "branches": [
        {
          "label": "Pan on a cooker",
          "items": [
            "Conduction through metal base",
            "Convection in water",
            "Insulating handle"
          ]
        },
        {
          "label": "Room heater",
          "items": [
            "Placed low",
            "Warm air rises, cool sinks"
          ]
        },
        {
          "label": "Extended only",
          "items": [
            "Fire: mostly radiation and convection",
            "Car radiator: conduction and convection, large fins"
          ]
        },
        {
          "label": "O Level only",
          "items": [
            "Infrared thermometer",
            "Vacuum flask",
            "Home insulation traps air"
          ]
        }
      ]
    },
    "flashcards": [
      {
        "front": "How does energy get from a flame into the water in a pan?",
        "back": "Conduction through the metal base, then convection currents in the water."
      },
      {
        "front": "Why are room heaters placed near the floor?",
        "back": "Warm air rises and spreads, cool air sinks back to the heater: a convection current heats the whole room."
      },
      {
        "front": "(Extended only) How does a fire warm your face?",
        "back": "Mainly by infrared radiation."
      },
      {
        "front": "(Extended only) Why does a car radiator have thin fins?",
        "back": "To give a large surface area, so energy passes to the air quickly."
      },
      {
        "front": "(O Level only) How does the vacuum in a flask reduce energy transfer?",
        "back": "No particles, so no conduction or convection."
      },
      {
        "front": "(O Level only) Why are flask walls silvered?",
        "back": "Shiny surfaces are poor emitters and reflect infrared back."
      },
      {
        "front": "(O Level only) How does an infrared thermometer work?",
        "back": "It measures how much infrared an object emits; hotter objects emit more."
      },
      {
        "front": "(O Level only) Why does loft insulation work?",
        "back": "It traps air, a poor conductor, which cannot form convection currents."
      }
    ]
  },
  "3.1": {
    "mindMap": {
      "centre": "General properties of waves",
      "branches": [
        {
          "label": "Waves",
          "items": [
            "Carry energy, not matter",
            "Ropes, springs, water"
          ]
        },
        {
          "label": "Words",
          "items": [
            "Wavelength: crest to crest",
            "Amplitude: rest to crest",
            "Frequency: waves per second (Hz)"
          ]
        },
        {
          "label": "v = fλ",
          "items": [
            "Speed in m/s",
            "f in Hz, λ in m"
          ]
        },
        {
          "label": "Types",
          "items": [
            "Transverse: light, water, S-waves",
            "Longitudinal: sound, P-waves"
          ]
        },
        {
          "label": "Behaviour",
          "items": [
            "Reflection",
            "Refraction: speed changes",
            "Diffraction: spreads through gaps"
          ]
        },
        {
          "label": "Extended and O Level",
          "items": [
            "Gap about one wavelength: most diffraction",
            "Longer wavelength diffracts more"
          ]
        }
      ]
    },
    "flashcards": [
      {
        "front": "What do waves transfer?",
        "back": "Energy, without transferring matter."
      },
      {
        "front": "What is wavelength?",
        "back": "The distance between two neighbouring crests (or matching points)."
      },
      {
        "front": "What is amplitude?",
        "back": "The biggest distance a point moves from its rest position."
      },
      {
        "front": "What is frequency?",
        "back": "The number of waves passing a point each second, in hertz."
      },
      {
        "front": "Waves of 2.0 Hz have a wavelength of 1.5 m. Speed?",
        "back": "3.0 m/s"
      },
      {
        "front": "Sound at 340 m/s has a frequency of 170 Hz. Wavelength?",
        "back": "2.0 m"
      },
      {
        "front": "Describe a transverse wave and give an example.",
        "back": "Vibrations at right angles to the direction of travel, such as light or water waves."
      },
      {
        "front": "Describe a longitudinal wave and give an example.",
        "back": "Vibrations along the direction of travel, such as sound."
      },
      {
        "front": "What happens to water waves going into shallower water?",
        "back": "They slow down and their wavelength gets shorter (they refract)."
      },
      {
        "front": "(Extended and O Level) When is diffraction greatest?",
        "back": "When the gap is about the same size as the wavelength."
      },
      {
        "front": "(Extended and O Level) Why can you hear round a door but not see round it?",
        "back": "Sound has a wavelength similar to the doorway, so it diffracts a lot; light's wavelength is tiny."
      }
    ]
  },
  "3.2.1": {
    "mindMap": {
      "centre": "Reflection of light",
      "branches": [
        {
          "label": "Law",
          "items": [
            "Angle of incidence = angle of reflection",
            "Measure from the normal"
          ]
        },
        {
          "label": "Plane mirror image",
          "items": [
            "Same size",
            "Same distance behind",
            "Virtual, upright",
            "Left and right swapped"
          ]
        },
        {
          "label": "Extended and O Level",
          "items": [
            "Construct image behind mirror",
            "Dashed lines behind mirror"
          ]
        }
      ]
    },
    "flashcards": [
      {
        "front": "What is the normal?",
        "back": "A line at 90° to the surface where the ray hits it."
      },
      {
        "front": "State the law of reflection.",
        "back": "Angle of incidence = angle of reflection."
      },
      {
        "front": "A ray hits a mirror at 30° to its surface. Angle of reflection?",
        "back": "60°, measured from the normal."
      },
      {
        "front": "Describe the image in a plane mirror.",
        "back": "Same size, same distance behind the mirror, virtual, upright, laterally inverted."
      },
      {
        "front": "Why is the image in a plane mirror virtual?",
        "back": "No light really goes behind the mirror; it cannot be put on a screen."
      },
      {
        "front": "(Extended and O Level) You stand 2.0 m from a mirror. How far are you from your image?",
        "back": "4.0 m"
      }
    ]
  },
  "3.2.2": {
    "mindMap": {
      "centre": "Refraction of light",
      "branches": [
        {
          "label": "Refraction",
          "items": [
            "Speed changes at a boundary",
            "Into glass: towards normal",
            "Out of glass: away from normal"
          ]
        },
        {
          "label": "Critical angle",
          "items": [
            "Refracted ray at 90°",
            "Glass about 42°"
          ]
        },
        {
          "label": "Total internal reflection",
          "items": [
            "Denser to less dense",
            "Angle bigger than critical angle"
          ]
        },
        {
          "label": "Extended and O Level",
          "items": [
            "n = sin i ÷ sin r",
            "n = 1 ÷ sin c",
            "Optical fibres"
          ]
        }
      ]
    },
    "flashcards": [
      {
        "front": "Why does light refract?",
        "back": "Its speed changes when it goes into a different material."
      },
      {
        "front": "Which way does light bend going from air into glass?",
        "back": "Towards the normal."
      },
      {
        "front": "What is the critical angle?",
        "back": "The angle of incidence in the denser material where the angle of refraction is 90°."
      },
      {
        "front": "Give the two conditions for total internal reflection.",
        "back": "Light going from denser to less dense material, and angle of incidence bigger than the critical angle."
      },
      {
        "front": "Give two uses of total internal reflection.",
        "back": "Any two: optical fibres, endoscopes, prisms in binoculars or periscopes."
      },
      {
        "front": "(Extended and O Level) i = 40°, r = 25.4°. Refractive index?",
        "back": "1.50"
      },
      {
        "front": "(Extended and O Level) Critical angle of glass with n = 1.5?",
        "back": "41.8°"
      },
      {
        "front": "(Extended and O Level) Give two advantages of optical fibres over copper cables.",
        "back": "Any two: more data, less signal loss, no electrical interference, lighter, more secure."
      }
    ]
  },
  "3.2.3": {
    "mindMap": {
      "centre": "Thin lenses",
      "branches": [
        {
          "label": "Lenses",
          "items": [
            "Converging: thicker middle",
            "Diverging: thinner middle"
          ]
        },
        {
          "label": "Words",
          "items": [
            "Principal axis",
            "Principal focus F",
            "Focal length f"
          ]
        },
        {
          "label": "Ray diagram",
          "items": [
            "Parallel ray then through F",
            "Centre ray goes straight"
          ]
        },
        {
          "label": "Images",
          "items": [
            "Real: rays meet, on a screen",
            "Virtual: rays seem to come from"
          ]
        },
        {
          "label": "Extended and O Level",
          "items": [
            "Magnifying glass: object inside F",
            "Short sight: diverging lens",
            "Long sight: converging lens"
          ]
        },
        {
          "label": "O Level only",
          "items": [
            "Magnification = image ÷ object length"
          ]
        }
      ]
    },
    "flashcards": [
      {
        "front": "What does a converging lens do to parallel rays?",
        "back": "Brings them together at the principal focus."
      },
      {
        "front": "What is the focal length?",
        "back": "The distance from the centre of the lens to the principal focus."
      },
      {
        "front": "Which two rays do you draw in a ray diagram?",
        "back": "One parallel to the axis then through F, and one through the centre that goes straight on."
      },
      {
        "front": "An object is beyond 2F of a converging lens. Describe the image.",
        "back": "Real, inverted, diminished."
      },
      {
        "front": "What is a virtual image?",
        "back": "An image where rays only seem to come from; it cannot be put on a screen."
      },
      {
        "front": "(Extended and O Level) Where must the object be for a magnifying glass?",
        "back": "Closer to the lens than the principal focus."
      },
      {
        "front": "(Extended and O Level) Which lens corrects short sight?",
        "back": "A diverging lens."
      },
      {
        "front": "(Extended and O Level) Which lens corrects long sight?",
        "back": "A converging lens."
      },
      {
        "front": "(O Level only) A 4.0 cm object gives a 2.0 cm image. Magnification?",
        "back": "0.50"
      }
    ]
  },
  "3.2.4": {
    "mindMap": {
      "centre": "Dispersion of light",
      "branches": [
        {
          "label": "Dispersion",
          "items": [
            "Prism splits white light",
            "Each colour bends differently"
          ]
        },
        {
          "label": "Order",
          "items": [
            "ROYGBIV",
            "Red: longest wavelength, lowest frequency",
            "Violet: bends most"
          ]
        },
        {
          "label": "Extended only",
          "items": [
            "Monochromatic: one frequency",
            "Lasers"
          ]
        }
      ]
    },
    "flashcards": [
      {
        "front": "What is dispersion?",
        "back": "White light splitting into colours because each colour refracts by a different amount."
      },
      {
        "front": "List the seven colours from red.",
        "back": "Red, orange, yellow, green, blue, indigo, violet."
      },
      {
        "front": "Which colour bends the most in a prism?",
        "back": "Violet."
      },
      {
        "front": "Which colour has the longest wavelength?",
        "back": "Red."
      },
      {
        "front": "Which colour has the highest frequency?",
        "back": "Violet."
      },
      {
        "front": "(Extended only) What is monochromatic light?",
        "back": "Light of a single frequency."
      }
    ]
  },
  "3.3": {
    "mindMap": {
      "centre": "Electromagnetic spectrum",
      "branches": [
        {
          "label": "Order",
          "items": [
            "Radio, micro, IR, visible",
            "UV, X-rays, gamma",
            "Frequency up, wavelength down"
          ]
        },
        {
          "label": "All EM waves",
          "items": [
            "Transverse",
            "Travel through a vacuum",
            "Same speed in a vacuum"
          ]
        },
        {
          "label": "Uses",
          "items": [
            "Radio: broadcasting",
            "Microwaves: phones, satellite TV",
            "UV: fake notes",
            "Gamma: sterilising"
          ]
        },
        {
          "label": "Dangers",
          "items": [
            "Microwaves: internal heating",
            "IR: burns",
            "UV: skin cancer",
            "X-rays, gamma: mutation"
          ]
        },
        {
          "label": "IGCSE only",
          "items": [
            "Satellites use microwaves",
            "Geostationary: TV"
          ]
        },
        {
          "label": "Extended and O Level",
          "items": [
            "3.0 × 10⁸ m/s"
          ]
        },
        {
          "label": "Extended only",
          "items": [
            "Digital: two values",
            "Higher data rate, regenerated"
          ]
        }
      ]
    },
    "flashcards": [
      {
        "front": "List the EM spectrum from lowest frequency.",
        "back": "Radio, microwaves, infrared, visible, ultraviolet, X-rays, gamma rays."
      },
      {
        "front": "Which EM wave has the longest wavelength?",
        "back": "Radio waves."
      },
      {
        "front": "What do all EM waves have in common?",
        "back": "Transverse, travel through a vacuum, same speed in a vacuum."
      },
      {
        "front": "Give a use of ultraviolet.",
        "back": "Any one: security marking, detecting fake bank notes, sterilising water."
      },
      {
        "front": "Give a use of gamma rays.",
        "back": "Sterilising food or medical equipment, or detecting and treating cancer."
      },
      {
        "front": "What harm can too much ultraviolet do?",
        "back": "Damage skin cells and eyes, leading to skin cancer and eye conditions."
      },
      {
        "front": "What harm can X-rays and gamma rays do?",
        "back": "Mutation or damage to body cells."
      },
      {
        "front": "(IGCSE only) Which waves are used to talk to satellites?",
        "back": "Microwaves."
      },
      {
        "front": "(Extended and O Level) Speed of EM waves in a vacuum?",
        "back": "3.0 × 10⁸ m/s"
      },
      {
        "front": "(Extended and O Level) Wavelength of 2.4 GHz microwaves?",
        "back": "0.125 m"
      },
      {
        "front": "(Extended only) What is a digital signal?",
        "back": "A signal with only two values, on and off (1 and 0)."
      },
      {
        "front": "(Extended only) Give two benefits of digital signals.",
        "back": "Higher data rate, and greater range because they can be regenerated accurately."
      }
    ]
  },
  "3.4": {
    "mindMap": {
      "centre": "Sound",
      "branches": [
        {
          "label": "Sound",
          "items": [
            "From vibrations",
            "Longitudinal",
            "Needs a medium"
          ]
        },
        {
          "label": "Numbers",
          "items": [
            "Hearing: 20 to 20 000 Hz",
            "Air: 330 to 350 m/s",
            "Ultrasound above 20 kHz"
          ]
        },
        {
          "label": "Loudness and pitch",
          "items": [
            "Amplitude: loudness",
            "Frequency: pitch"
          ]
        },
        {
          "label": "Echo",
          "items": [
            "Reflected sound",
            "Double the distance"
          ]
        },
        {
          "label": "Extended and O Level",
          "items": [
            "Compressions and rarefactions",
            "Solids fastest, gases slowest",
            "Sonar: depth = vt ÷ 2"
          ]
        },
        {
          "label": "O Level only",
          "items": [
            "Timbre: wave shape"
          ]
        }
      ]
    },
    "flashcards": [
      {
        "front": "How is sound produced?",
        "back": "By vibrating objects."
      },
      {
        "front": "Is sound transverse or longitudinal?",
        "back": "Longitudinal."
      },
      {
        "front": "What is the range of human hearing?",
        "back": "20 Hz to 20 000 Hz."
      },
      {
        "front": "Why can sound not travel through space?",
        "back": "It needs a medium; space is a vacuum."
      },
      {
        "front": "What is the speed of sound in air?",
        "back": "About 330 to 350 m/s."
      },
      {
        "front": "What changes the loudness and the pitch of a sound?",
        "back": "Amplitude changes loudness; frequency changes pitch."
      },
      {
        "front": "What is an echo?",
        "back": "A reflected sound wave."
      },
      {
        "front": "A clap echoes off a wall 85 m away after 0.50 s. Speed of sound?",
        "back": "340 m/s"
      },
      {
        "front": "What is ultrasound?",
        "back": "Sound above 20 kHz."
      },
      {
        "front": "(Extended and O Level) What is a compression?",
        "back": "A region where the particles are close together."
      },
      {
        "front": "(Extended and O Level) Where does sound travel fastest: solid, liquid or gas?",
        "back": "Solids."
      },
      {
        "front": "(Extended and O Level) An echo returns after 0.40 s in water at 1500 m/s. Depth?",
        "back": "300 m"
      },
      {
        "front": "(O Level only) What is timbre?",
        "back": "The quality of a sound, shown by the shape of the wave."
      }
    ]
  },
  "4.1": {
    "mindMap": {
      "centre": "Simple magnetism and magnetic fields",
      "branches": [
        {
          "label": "Poles",
          "items": [
            "Like poles repel",
            "Unlike poles attract",
            "Repulsion proves a magnet"
          ]
        },
        {
          "label": "Materials",
          "items": [
            "Magnetic: iron, steel, nickel, cobalt",
            "Soft iron: temporary",
            "Steel: permanent"
          ]
        },
        {
          "label": "Fields",
          "items": [
            "Region where a pole feels a force",
            "N to S outside the magnet",
            "Compass or iron filings"
          ]
        },
        {
          "label": "Uses",
          "items": [
            "Permanent: compasses, speakers",
            "Electromagnets: cranes, relays"
          ]
        },
        {
          "label": "Extended and O Level",
          "items": [
            "Close lines: strong field"
          ]
        },
        {
          "label": "Extended only",
          "items": [
            "Forces from interacting fields"
          ]
        }
      ]
    },
    "flashcards": [
      {
        "front": "What happens when two N poles are brought together?",
        "back": "They repel."
      },
      {
        "front": "Why is attraction not a test for a magnet?",
        "back": "Magnets also attract unmagnetised magnetic materials like iron; only repulsion proves a magnet."
      },
      {
        "front": "Name four magnetic materials.",
        "back": "Iron, steel, nickel, cobalt."
      },
      {
        "front": "What is induced magnetism?",
        "back": "Magnetism caused in a magnetic material placed near a magnet."
      },
      {
        "front": "Which makes a permanent magnet: soft iron or steel?",
        "back": "Steel."
      },
      {
        "front": "What is a magnetic field?",
        "back": "A region where a magnetic pole experiences a force."
      },
      {
        "front": "Which way do field lines point?",
        "back": "The direction of the force on a north pole: from N to S outside the magnet."
      },
      {
        "front": "How do you plot field lines?",
        "back": "Move a plotting compass step by step, marking where its needle points; or use iron filings for the pattern."
      },
      {
        "front": "(Extended and O Level) What does the spacing of field lines show?",
        "back": "Field strength: closer lines mean a stronger field."
      },
      {
        "front": "(Extended only) Where do magnetic forces come from?",
        "back": "Interactions between magnetic fields."
      }
    ]
  },
  "4.2.1": {
    "mindMap": {
      "centre": "Electric charge",
      "branches": [
        {
          "label": "Charges",
          "items": [
            "Positive and negative",
            "Like repel, unlike attract"
          ]
        },
        {
          "label": "Friction",
          "items": [
            "Only electrons move",
            "Gain electrons: negative",
            "Lose electrons: positive"
          ]
        },
        {
          "label": "Materials",
          "items": [
            "Conductors: free electrons",
            "Insulators: no free electrons"
          ]
        },
        {
          "label": "Extended and O Level",
          "items": [
            "Charge in coulombs",
            "Field: force on a charge",
            "Field lines + to −"
          ]
        }
      ]
    },
    "flashcards": [
      {
        "front": "What happens when two negative charges are brought together?",
        "back": "They repel."
      },
      {
        "front": "A polythene rod is rubbed with a cloth and becomes negative. What moved?",
        "back": "Electrons moved from the cloth to the rod."
      },
      {
        "front": "Why does the cloth become positive?",
        "back": "It lost electrons."
      },
      {
        "front": "Why are metals good conductors?",
        "back": "They have free electrons that can move through the metal."
      },
      {
        "front": "Name two insulators.",
        "back": "Any two: plastic, rubber, glass, dry wood."
      },
      {
        "front": "How can you test if a material conducts?",
        "back": "Put it in a circuit with a cell and lamp; the lamp lights if it conducts."
      },
      {
        "front": "(Extended and O Level) What is the unit of charge?",
        "back": "The coulomb (C)."
      },
      {
        "front": "(Extended and O Level) What is an electric field?",
        "back": "A region where an electric charge experiences a force."
      },
      {
        "front": "(Extended and O Level) Describe the field between two oppositely charged plates.",
        "back": "Evenly spaced parallel lines from the positive plate to the negative plate."
      }
    ]
  },
  "4.2.2": {
    "mindMap": {
      "centre": "Electric current",
      "branches": [
        {
          "label": "Current",
          "items": [
            "Flow of charge",
            "Free electrons in metals",
            "Unit: ampere"
          ]
        },
        {
          "label": "Ammeter",
          "items": [
            "In series",
            "Choose a suitable range"
          ]
        },
        {
          "label": "d.c. and a.c.",
          "items": [
            "d.c.: one direction (cells)",
            "a.c.: changes direction (mains)"
          ]
        },
        {
          "label": "Extended and O Level",
          "items": [
            "I = Q ÷ t",
            "1 A = 1 C/s",
            "Conventional: + to −"
          ]
        }
      ]
    },
    "flashcards": [
      {
        "front": "What is electric current?",
        "back": "A flow of charge (the rate of flow of charge)."
      },
      {
        "front": "How is an ammeter connected?",
        "back": "In series."
      },
      {
        "front": "What carries current in a metal?",
        "back": "Free electrons."
      },
      {
        "front": "What is the difference between d.c. and a.c.?",
        "back": "d.c. flows one way only; a.c. keeps changing direction."
      },
      {
        "front": "(Extended and O Level) 30 C flows in 60 s. Current?",
        "back": "0.50 A"
      },
      {
        "front": "(Extended and O Level) 0.25 A for 2 minutes. Charge?",
        "back": "30 C"
      },
      {
        "front": "(Extended and O Level) Which way does conventional current flow?",
        "back": "From positive to negative (electrons flow the other way)."
      }
    ]
  },
  "4.2.3": {
    "mindMap": {
      "centre": "Electromotive force and potential difference",
      "branches": [
        {
          "label": "e.m.f.",
          "items": [
            "Work done by source per unit charge",
            "Complete circuit",
            "Volts"
          ]
        },
        {
          "label": "p.d.",
          "items": [
            "Work done per unit charge through a component",
            "Volts"
          ]
        },
        {
          "label": "Voltmeter",
          "items": [
            "In parallel",
            "Across the component"
          ]
        },
        {
          "label": "Extended and O Level",
          "items": [
            "E = W ÷ Q",
            "V = W ÷ Q",
            "1 V = 1 J/C"
          ]
        },
        {
          "label": "O Level only",
          "items": [
            "Identical cells in parallel: e.m.f. of one cell"
          ]
        }
      ]
    },
    "flashcards": [
      {
        "front": "Define e.m.f.",
        "back": "The electrical work done by a source in moving a unit charge round a complete circuit."
      },
      {
        "front": "Define p.d.",
        "back": "The work done by a unit charge passing through a component."
      },
      {
        "front": "What is the unit of e.m.f. and p.d.?",
        "back": "The volt (V)."
      },
      {
        "front": "How is a voltmeter connected?",
        "back": "In parallel, across the component."
      },
      {
        "front": "(Extended and O Level) A battery does 18 J moving 2.0 C. e.m.f.?",
        "back": "9.0 V"
      },
      {
        "front": "(Extended and O Level) 3.0 C transfers 36 J in a lamp. p.d.?",
        "back": "12 V"
      },
      {
        "front": "(O Level only) Two identical 1.5 V cells in parallel give what e.m.f.?",
        "back": "1.5 V"
      }
    ]
  },
  "4.2.4": {
    "mindMap": {
      "centre": "Resistance",
      "branches": [
        {
          "label": "R = V ÷ I",
          "items": [
            "Unit: ohm (Ω)",
            "Voltmeter and ammeter"
          ]
        },
        {
          "label": "Wires",
          "items": [
            "Longer: more resistance",
            "Thicker: less resistance"
          ]
        },
        {
          "label": "Extended and O Level",
          "items": [
            "Resistor: straight line",
            "Lamp: curve, R rises",
            "Diode: one way",
            "R ∝ L, R ∝ 1/A"
          ]
        },
        {
          "label": "O Level only",
          "items": [
            "Ohm's law: I ∝ V at constant temperature"
          ]
        }
      ]
    },
    "flashcards": [
      {
        "front": "Give the equation for resistance.",
        "back": "R = V ÷ I"
      },
      {
        "front": "6.0 V gives 0.30 A. Resistance?",
        "back": "20 Ω"
      },
      {
        "front": "What is the unit of resistance?",
        "back": "The ohm (Ω)."
      },
      {
        "front": "What happens to resistance if a wire is made longer?",
        "back": "It increases."
      },
      {
        "front": "What happens to resistance if a wire is made thicker?",
        "back": "It decreases."
      },
      {
        "front": "(Extended and O Level) Describe the I-V graph of a filament lamp.",
        "back": "A curve that flattens off, because resistance increases as the filament heats up."
      },
      {
        "front": "(Extended and O Level) Describe the I-V graph of a diode.",
        "back": "Almost no current one way; current rises steeply the other way above a small p.d."
      },
      {
        "front": "(Extended and O Level) A 50 cm wire is 4.0 Ω. What is 100 cm of the same wire?",
        "back": "8.0 Ω"
      },
      {
        "front": "(O Level only) State Ohm's law.",
        "back": "Current through a metallic conductor is proportional to the p.d. across it, at constant temperature."
      }
    ]
  },
  "4.2.5": {
    "mindMap": {
      "centre": "Electrical energy and electrical power",
      "branches": [
        {
          "label": "Energy transfer",
          "items": [
            "Source to components",
            "Then to surroundings"
          ]
        },
        {
          "label": "Equations",
          "items": [
            "P = IV",
            "E = IVt (t in s)"
          ]
        },
        {
          "label": "kWh",
          "items": [
            "1 kW for 1 hour",
            "kW × hours",
            "Cost = kWh × price"
          ]
        }
      ]
    },
    "flashcards": [
      {
        "front": "Give the equation for electrical power.",
        "back": "P = I × V"
      },
      {
        "front": "A kettle takes 10 A at 230 V. Power?",
        "back": "2300 W"
      },
      {
        "front": "Give the equation for electrical energy.",
        "back": "E = I × V × t"
      },
      {
        "front": "A 12 V lamp takes 0.50 A for 1 minute. Energy?",
        "back": "360 J"
      },
      {
        "front": "What is a kilowatt-hour?",
        "back": "The energy transferred by a 1 kW appliance in 1 hour."
      },
      {
        "front": "A 2.0 kW heater runs for 3 hours at 20 cents per kWh. Cost?",
        "back": "120 cents"
      },
      {
        "front": "How many joules in 1 kWh?",
        "back": "3 600 000 J"
      }
    ]
  },
  "4.3.1": {
    "mindMap": {
      "centre": "Circuit diagrams and circuit components",
      "branches": [
        {
          "label": "Sources",
          "items": [
            "Cell: long line positive",
            "Battery, power supply, generator"
          ]
        },
        {
          "label": "Control",
          "items": [
            "Switch",
            "Variable resistor",
            "Fuse, relay"
          ]
        },
        {
          "label": "Sensors",
          "items": [
            "NTC thermistor: hotter, lower R",
            "LDR: brighter, lower R"
          ]
        },
        {
          "label": "Meters",
          "items": [
            "Ammeter in series",
            "Voltmeter in parallel"
          ]
        },
        {
          "label": "Extended and O Level",
          "items": [
            "Diode: one direction",
            "LED: diode that gives light"
          ]
        }
      ]
    },
    "flashcards": [
      {
        "front": "Which line of a cell symbol is positive?",
        "back": "The long thin line."
      },
      {
        "front": "What happens to an NTC thermistor's resistance when it gets hotter?",
        "back": "It decreases."
      },
      {
        "front": "What happens to an LDR's resistance in bright light?",
        "back": "It decreases."
      },
      {
        "front": "What does a relay do?",
        "back": "Uses a small current in a coil to switch a separate circuit with a bigger current."
      },
      {
        "front": "What does a fuse do?",
        "back": "Melts and breaks the circuit if the current is too big."
      },
      {
        "front": "What does a variable resistor do?",
        "back": "Lets you change the resistance, and so the current."
      },
      {
        "front": "(Extended and O Level) What does a diode do?",
        "back": "Lets current flow in one direction only."
      },
      {
        "front": "(Extended and O Level) What is an LED?",
        "back": "A diode that gives out light when current flows the right way."
      }
    ]
  },
  "4.3.2": {
    "mindMap": {
      "centre": "Series and parallel circuits",
      "branches": [
        {
          "label": "Series",
          "items": [
            "Same current everywhere",
            "R = R₁ + R₂",
            "One breaks: all go out"
          ]
        },
        {
          "label": "Parallel",
          "items": [
            "Source current bigger than each branch",
            "Combined R less than either",
            "One breaks: others stay on"
          ]
        },
        {
          "label": "Cells in series",
          "items": [
            "e.m.f.s add up"
          ]
        },
        {
          "label": "Extended and O Level",
          "items": [
            "Current in = current out",
            "Series p.d.s add up",
            "Parallel branches: same p.d.",
            "R = R₁R₂ ÷ (R₁ + R₂)"
          ]
        }
      ]
    },
    "flashcards": [
      {
        "front": "How does current vary round a series circuit?",
        "back": "It is the same everywhere."
      },
      {
        "front": "Four 1.5 V cells in series give what e.m.f.?",
        "back": "6.0 V"
      },
      {
        "front": "6.0 Ω and 4.0 Ω in series. Total resistance?",
        "back": "10 Ω"
      },
      {
        "front": "Two resistors in parallel: is the total bigger or smaller than each?",
        "back": "Smaller than either."
      },
      {
        "front": "Give two advantages of lamps in parallel at home.",
        "back": "Each gets full p.d.; each can be switched separately; if one breaks the others stay on."
      },
      {
        "front": "(Extended and O Level) State the junction rule.",
        "back": "Current into a junction equals current out of it."
      },
      {
        "front": "(Extended and O Level) What is the p.d. across each parallel branch?",
        "back": "The same as across the whole parallel arrangement."
      },
      {
        "front": "(Extended and O Level) 6.0 Ω and 3.0 Ω in parallel. Combined resistance?",
        "back": "2.0 Ω"
      }
    ]
  },
  "4.3.3": {
    "mindMap": {
      "centre": "Action and use of circuit components",
      "branches": [
        {
          "label": "Same current",
          "items": [
            "Bigger R, bigger p.d."
          ]
        },
        {
          "label": "Extended and O Level",
          "items": [
            "Potential divider shares p.d.",
            "R₁ ÷ R₂ = V₁ ÷ V₂",
            "Thermistor and LDR sensors"
          ]
        }
      ]
    },
    "flashcards": [
      {
        "front": "For a constant current, what happens to p.d. as resistance increases?",
        "back": "It increases."
      },
      {
        "front": "(Extended and O Level) What is a potential divider?",
        "back": "Two resistors in series that share the supply p.d."
      },
      {
        "front": "(Extended and O Level) 9.0 V across 2.0 kΩ and 1.0 kΩ in series. p.d. across each?",
        "back": "6.0 V and 3.0 V"
      },
      {
        "front": "(Extended and O Level) In a street light sensor, why does the output rise at dusk?",
        "back": "The LDR's resistance rises in the dark, so it takes a bigger share of the p.d."
      },
      {
        "front": "(Extended and O Level) How can you make the output p.d. of a divider adjustable?",
        "back": "Use a variable resistor."
      }
    ]
  },
  "4.4": {
    "mindMap": {
      "centre": "Electrical safety",
      "branches": [
        {
          "label": "Hazards",
          "items": [
            "Damaged insulation",
            "Overheating cables",
            "Damp conditions",
            "Overloaded sockets"
          ]
        },
        {
          "label": "Wires",
          "items": [
            "Live: brown",
            "Neutral: blue",
            "Earth: green and yellow"
          ]
        },
        {
          "label": "Fuses",
          "items": [
            "Melt if current too big",
            "Rating just above normal current",
            "In the live wire"
          ]
        },
        {
          "label": "Earthing",
          "items": [
            "Live touches case",
            "Large current to earth",
            "Fuse melts"
          ]
        },
        {
          "label": "Double insulation",
          "items": [
            "Plastic case",
            "No earth needed",
            "Still needs a fuse"
          ]
        }
      ]
    },
    "flashcards": [
      {
        "front": "Why is damaged insulation dangerous?",
        "back": "Bare live wires can give a shock or cause a fire."
      },
      {
        "front": "Why is overloading a socket dangerous?",
        "back": "Too much current makes the cables overheat and can cause a fire."
      },
      {
        "front": "Why must the switch be in the live wire?",
        "back": "So that when it is off, the appliance is disconnected from the live supply."
      },
      {
        "front": "How does a fuse work?",
        "back": "Too big a current heats the thin wire so it melts, breaking the circuit."
      },
      {
        "front": "An appliance takes 6.0 A. Choose a fuse: 3 A, 5 A or 13 A.",
        "back": "13 A"
      },
      {
        "front": "How does earthing protect you?",
        "back": "If live touches the metal case, a large current flows to earth and blows the fuse, cutting off the live supply."
      },
      {
        "front": "What is a double-insulated appliance?",
        "back": "One with a plastic case and no exposed metal, so it needs no earth wire."
      },
      {
        "front": "Why does a double-insulated appliance still need a fuse?",
        "back": "To protect the circuit and cables from too much current."
      }
    ]
  },
  "4.5.1": {
    "mindMap": {
      "centre": "Electromagnetic induction",
      "branches": [
        {
          "label": "Induction",
          "items": [
            "Wire cuts field lines",
            "Or field changes in a coil",
            "Induced e.m.f."
          ]
        },
        {
          "label": "Experiment",
          "items": [
            "Magnet into coil: flick",
            "Still: no reading",
            "Out: other way"
          ]
        },
        {
          "label": "Bigger e.m.f.",
          "items": [
            "Faster movement",
            "Stronger magnet",
            "More turns"
          ]
        },
        {
          "label": "Extended and O Level",
          "items": [
            "Lenz's law: opposes the change"
          ]
        },
        {
          "label": "Extended only",
          "items": [
            "Right-hand rule for generators"
          ]
        }
      ]
    },
    "flashcards": [
      {
        "front": "When is an e.m.f. induced in a conductor?",
        "back": "When it moves across a magnetic field, or when the field linking it changes."
      },
      {
        "front": "A magnet is held still inside a coil. Is a current induced?",
        "back": "No; there must be movement or a changing field."
      },
      {
        "front": "What happens to the galvanometer when the magnet is pulled out instead of pushed in?",
        "back": "It deflects the opposite way."
      },
      {
        "front": "Name three ways to increase the induced e.m.f.",
        "back": "Move faster, use a stronger magnet, use more turns."
      },
      {
        "front": "(Extended and O Level) State Lenz's law.",
        "back": "The induced e.m.f. (and current) opposes the change that produces it."
      },
      {
        "front": "(Extended and O Level) An N pole is pushed into a coil. What pole forms at the near end?",
        "back": "An N pole, which repels the magnet."
      },
      {
        "front": "(Extended only) Which hand rule gives the direction of induced current?",
        "back": "Fleming's right-hand rule."
      }
    ]
  },
  "4.5.2": {
    "mindMap": {
      "centre": "The a.c. generator",
      "branches": [
        {
          "label": "Rotating coil",
          "items": [
            "Coil turns in a field",
            "Slip rings and brushes",
            "Alternating e.m.f."
          ]
        },
        {
          "label": "Rotating magnet",
          "items": [
            "Magnet turns in a fixed coil",
            "No slip rings needed"
          ]
        },
        {
          "label": "e.m.f.-time graph",
          "items": [
            "Coil horizontal: peak",
            "Coil vertical: zero",
            "One turn: one wave"
          ]
        }
      ]
    },
    "flashcards": [
      {
        "front": "What do slip rings and brushes do in a generator?",
        "back": "Connect the turning coil to the outside circuit without twisting the wires."
      },
      {
        "front": "Why is the e.m.f. from a generator alternating?",
        "back": "Each side of the coil moves up then down through the field."
      },
      {
        "front": "Where is the coil when the e.m.f. is biggest?",
        "back": "Horizontal (parallel to the field), cutting field lines fastest."
      },
      {
        "front": "Where is the coil when the e.m.f. is zero?",
        "back": "Vertical, moving along the field lines."
      },
      {
        "front": "What happens to the graph if the coil turns faster?",
        "back": "Higher peaks and more waves per second (higher frequency)."
      },
      {
        "front": "How many waves does one full turn give?",
        "back": "One complete wave."
      }
    ]
  },
  "4.5.3": {
    "mindMap": {
      "centre": "Magnetic effect of a current",
      "branches": [
        {
          "label": "Straight wire",
          "items": [
            "Circles round the wire",
            "Right-hand grip rule"
          ]
        },
        {
          "label": "Solenoid",
          "items": [
            "Like a bar magnet outside",
            "Strong, uniform inside"
          ]
        },
        {
          "label": "Uses",
          "items": [
            "Relay: small current switches big one",
            "Loudspeaker: coil and cone vibrate"
          ]
        },
        {
          "label": "Extended and O Level",
          "items": [
            "Strongest near wire, inside solenoid",
            "Bigger current: stronger",
            "Reverse current: field reverses"
          ]
        }
      ]
    },
    "flashcards": [
      {
        "front": "Describe the field round a straight wire.",
        "back": "Circles centred on the wire."
      },
      {
        "front": "How do you find the direction of the field round a wire?",
        "back": "Right-hand grip rule: thumb along the current, fingers curl the way of the field."
      },
      {
        "front": "Describe the field of a solenoid.",
        "back": "Like a bar magnet's outside; straight, parallel and strong inside."
      },
      {
        "front": "How does a relay work?",
        "back": "A small current magnetises a coil, which attracts an armature that closes contacts in a second circuit."
      },
      {
        "front": "How does a loudspeaker make sound?",
        "back": "An a.c. in a coil in a magnet's field makes the coil and cone vibrate."
      },
      {
        "front": "(Extended and O Level) Where is the field round a wire strongest?",
        "back": "Close to the wire."
      },
      {
        "front": "(Extended and O Level) What happens to a solenoid's field if the current is reversed?",
        "back": "It reverses: N and S swap."
      }
    ]
  },
  "4.5.4": {
    "mindMap": {
      "centre": "Force on a current-carrying conductor",
      "branches": [
        {
          "label": "Motor effect",
          "items": [
            "Wire in field feels a force",
            "At right angles to field and current"
          ]
        },
        {
          "label": "Reversing",
          "items": [
            "Reverse current: force reverses",
            "Reverse field: force reverses",
            "Both: same as before"
          ]
        },
        {
          "label": "Extended and O Level",
          "items": [
            "Fleming's left-hand rule",
            "Thumb thrust, first field, second current"
          ]
        },
        {
          "label": "Extended only",
          "items": [
            "Charged beams curve",
            "Electrons: opposite to conventional current"
          ]
        },
        {
          "label": "O Level only",
          "items": [
            "Parallel wires: same direction attract",
            "Opposite directions repel"
          ]
        }
      ]
    },
    "flashcards": [
      {
        "front": "What happens to a current-carrying wire in a magnetic field?",
        "back": "It feels a force at right angles to the field and the current."
      },
      {
        "front": "What happens if the current is reversed?",
        "back": "The force reverses."
      },
      {
        "front": "What happens if both the current and the field are reversed?",
        "back": "The force is in the same direction as before."
      },
      {
        "front": "When is there no force on the wire?",
        "back": "When it is parallel to the field."
      },
      {
        "front": "(Extended and O Level) In Fleming's left-hand rule, what does the first finger show?",
        "back": "The magnetic field (N to S)."
      },
      {
        "front": "(Extended and O Level) Field into the page, current to the right. Which way is the force?",
        "back": "Up the page."
      },
      {
        "front": "(Extended only) Why does a beam of electrons curve in a magnetic field?",
        "back": "Moving charges are a current, so they feel a force at right angles to their motion."
      },
      {
        "front": "(O Level only) Two parallel wires carry currents in the same direction. What happens?",
        "back": "They attract."
      }
    ]
  },
  "4.5.5": {
    "mindMap": {
      "centre": "The d.c. motor",
      "branches": [
        {
          "label": "Turning effect",
          "items": [
            "Forces up and down on the two sides",
            "Coil rotates"
          ]
        },
        {
          "label": "Bigger turning effect",
          "items": [
            "More turns",
            "Bigger current",
            "Stronger field"
          ]
        },
        {
          "label": "Extended and O Level",
          "items": [
            "Split-ring commutator",
            "Reverses current every half turn",
            "Brushes stay still"
          ]
        }
      ]
    },
    "flashcards": [
      {
        "front": "Why does a current-carrying coil in a field turn?",
        "back": "The two sides carry opposite currents, so one is pushed up and the other down."
      },
      {
        "front": "Name three ways to increase the turning effect.",
        "back": "More turns, bigger current, stronger magnetic field."
      },
      {
        "front": "How can you make the motor turn the other way?",
        "back": "Reverse the current or the field."
      },
      {
        "front": "(Extended and O Level) What does the split-ring commutator do?",
        "back": "Reverses the current in the coil every half turn, so it keeps turning the same way."
      },
      {
        "front": "(Extended and O Level) What do the brushes do?",
        "back": "Carry current into the coil through the commutator; they stay still."
      },
      {
        "front": "(Extended and O Level) Why doesn't the coil stop at the vertical position?",
        "back": "Its momentum carries it past."
      }
    ]
  },
  "4.5.6": {
    "mindMap": {
      "centre": "The transformer",
      "branches": [
        {
          "label": "Structure",
          "items": [
            "Primary coil",
            "Secondary coil",
            "Soft iron core"
          ]
        },
        {
          "label": "Types",
          "items": [
            "Step-up: more secondary turns",
            "Step-down: fewer secondary turns"
          ]
        },
        {
          "label": "Equation",
          "items": [
            "Vp ÷ Vs = Np ÷ Ns"
          ]
        },
        {
          "label": "Transmission",
          "items": [
            "High voltage, low current",
            "Less heating in cables"
          ]
        },
        {
          "label": "Extended and O Level",
          "items": [
            "a.c. makes changing field",
            "Induces e.m.f. in secondary",
            "Needs a.c."
          ]
        },
        {
          "label": "Extended only",
          "items": [
            "IpVp = IsVs",
            "Power loss = I²R"
          ]
        }
      ]
    },
    "flashcards": [
      {
        "front": "What does a transformer do?",
        "back": "Changes the size of an alternating voltage."
      },
      {
        "front": "What is the core made of and why?",
        "back": "Soft iron, because it is easily magnetised and demagnetised."
      },
      {
        "front": "What is a step-up transformer?",
        "back": "One with more turns on the secondary, giving a bigger output voltage."
      },
      {
        "front": "230 V input, 2000 primary turns, 100 secondary turns. Output?",
        "back": "11.5 V"
      },
      {
        "front": "Why is electricity transmitted at high voltage?",
        "back": "Lower current, so less energy is wasted heating the cables."
      },
      {
        "front": "(Extended and O Level) Why does a transformer need a.c.?",
        "back": "Only a changing magnetic field induces an e.m.f. in the secondary."
      },
      {
        "front": "(Extended only) A 100% efficient transformer: 0.50 A at 230 V in, 11.5 V out. Output current?",
        "back": "10 A"
      },
      {
        "front": "(Extended only) Why does ten times the voltage cut cable losses by 100 times?",
        "back": "Current falls to a tenth, and power loss = I²R depends on current squared."
      }
    ]
  },
  "4.6": {
    "mindMap": {
      "centre": "Uses of an oscilloscope",
      "branches": [
        {
          "label": "What it shows",
          "items": [
            "Graph of p.d. against time",
            "Shape of a signal"
          ]
        },
        {
          "label": "Y-gain",
          "items": [
            "Volts per division",
            "p.d. = divisions × Y-gain"
          ]
        },
        {
          "label": "Timebase",
          "items": [
            "Time per division",
            "Period = divisions × timebase",
            "f = 1 ÷ T"
          ]
        }
      ]
    },
    "flashcards": [
      {
        "front": "What does an oscilloscope display?",
        "back": "A graph of p.d. against time (a waveform)."
      },
      {
        "front": "What does the Y-gain setting tell you?",
        "back": "How many volts each vertical division stands for."
      },
      {
        "front": "Peak is 3 divisions, Y-gain 2 V/div. Peak p.d.?",
        "back": "6 V"
      },
      {
        "front": "What does the timebase setting tell you?",
        "back": "How much time each horizontal division stands for."
      },
      {
        "front": "One wave is 4 divisions at 5 ms/div. Period and frequency?",
        "back": "20 ms and 50 Hz"
      },
      {
        "front": "How do you measure peak p.d. correctly?",
        "back": "From the centre line to the top of a peak, not trough to peak."
      }
    ]
  },
  "5.1.1": {
    "mindMap": {
      "centre": "The atom",
      "branches": [
        {
          "label": "Structure",
          "items": [
            "Tiny positive nucleus",
            "Electrons orbit outside",
            "Mostly empty space"
          ]
        },
        {
          "label": "Ions",
          "items": [
            "Lose electrons: positive ion",
            "Gain electrons: negative ion"
          ]
        },
        {
          "label": "Extended and O Level",
          "items": [
            "Alpha scattering by gold foil",
            "Most pass straight through",
            "A few bounce back"
          ]
        }
      ]
    },
    "flashcards": [
      {
        "front": "Describe the structure of an atom.",
        "back": "A tiny positively charged nucleus, with negatively charged electrons moving in orbits around it."
      },
      {
        "front": "Where is most of the mass of an atom?",
        "back": "In the nucleus."
      },
      {
        "front": "What forms when an atom loses an electron?",
        "back": "A positive ion."
      },
      {
        "front": "What forms when an atom gains an electron?",
        "back": "A negative ion."
      },
      {
        "front": "(Extended and O Level) What did most alpha particles do in the gold foil experiment?",
        "back": "Passed straight through, showing the atom is mostly empty space."
      },
      {
        "front": "(Extended and O Level) Why did a very few alpha particles bounce back?",
        "back": "They came close to a tiny, dense, positive nucleus and were strongly repelled."
      },
      {
        "front": "(Extended and O Level) Name the three conclusions from alpha scattering.",
        "back": "The nucleus is very small, it is positively charged, and it holds most of the mass."
      }
    ]
  },
  "5.1.2": {
    "mindMap": {
      "centre": "The nucleus",
      "branches": [
        {
          "label": "Particles",
          "items": [
            "Proton: +1, mass 1",
            "Neutron: 0, mass 1",
            "Electron: −1, tiny mass"
          ]
        },
        {
          "label": "Numbers",
          "items": [
            "Z = proton number",
            "A = nucleon number",
            "Neutrons = A − Z"
          ]
        },
        {
          "label": "Isotopes",
          "items": [
            "Same protons",
            "Different neutrons"
          ]
        },
        {
          "label": "Extended and O Level",
          "items": [
            "Fission: big nucleus splits",
            "Fusion: small nuclei join",
            "Both release energy"
          ]
        },
        {
          "label": "Extended only",
          "items": [
            "Z gives relative charge",
            "A gives relative mass"
          ]
        },
        {
          "label": "O Level only",
          "items": [
            "Chain reaction",
            "Moderator, control rods, coolant"
          ]
        }
      ]
    },
    "flashcards": [
      {
        "front": "What is the proton number Z?",
        "back": "The number of protons in the nucleus."
      },
      {
        "front": "What is the nucleon number A?",
        "back": "The total number of protons and neutrons in the nucleus."
      },
      {
        "front": "How many neutrons are in uranium-235 (Z = 92)?",
        "back": "235 minus 92 = 143."
      },
      {
        "front": "What are isotopes?",
        "back": "Atoms of the same element with the same number of protons but different numbers of neutrons."
      },
      {
        "front": "Why do isotopes of an element react the same way chemically?",
        "back": "They have the same number of protons, so the same number of electrons."
      },
      {
        "front": "(Extended and O Level) What is nuclear fission?",
        "back": "A large nucleus such as uranium-235 absorbs a neutron and splits into two smaller nuclei, releasing neutrons and energy."
      },
      {
        "front": "(Extended and O Level) What is nuclear fusion?",
        "back": "Two light nuclei join to make a heavier nucleus, releasing energy. It powers the Sun."
      },
      {
        "front": "(Extended and O Level) In a nuclear equation, what must balance?",
        "back": "The top numbers (nucleon numbers) and the bottom numbers (proton numbers or charge)."
      },
      {
        "front": "(Extended only) What does the proton number tell you about the nucleus?",
        "back": "Its relative charge."
      },
      {
        "front": "(O Level only) What do control rods do in a reactor?",
        "back": "Absorb neutrons, to control the rate of the chain reaction."
      },
      {
        "front": "(O Level only) What does the moderator do?",
        "back": "Slows down the neutrons so they are more likely to cause fission."
      }
    ]
  },
  "5.2.1": {
    "mindMap": {
      "centre": "Detection of radioactivity",
      "branches": [
        {
          "label": "Background",
          "items": [
            "Radon gas",
            "Rocks and buildings",
            "Food and drink",
            "Cosmic rays"
          ]
        },
        {
          "label": "Detecting",
          "items": [
            "GM tube and counter",
            "Counts per second or per minute"
          ]
        },
        {
          "label": "Extended and O Level",
          "items": [
            "Corrected = measured − background"
          ]
        },
        {
          "label": "O Level only",
          "items": [
            "Cloud chamber or spark counter: alpha",
            "GM tube: beta and gamma"
          ]
        }
      ]
    },
    "flashcards": [
      {
        "front": "What is background radiation?",
        "back": "Ionising radiation that is around us all the time, from natural and man-made sources."
      },
      {
        "front": "Name four sources of background radiation.",
        "back": "Radon gas, rocks and buildings, food and drink, cosmic rays."
      },
      {
        "front": "What does a Geiger-Müller tube with a counter measure?",
        "back": "The count rate: the number of counts in a certain time."
      },
      {
        "front": "Give the units of count rate.",
        "back": "Counts per second or counts per minute."
      },
      {
        "front": "(Extended and O Level) Background is 15 counts/min and the reading with the source is 75 counts/min. Find the corrected count rate.",
        "back": "75 minus 15 = 60 counts/min."
      },
      {
        "front": "(O Level only) Which detector suits alpha particles?",
        "back": "A cloud chamber or a spark counter."
      }
    ]
  },
  "5.2.2": {
    "mindMap": {
      "centre": "The three types of nuclear emission",
      "branches": [
        {
          "label": "Alpha",
          "items": [
            "Helium nucleus",
            "Stopped by paper",
            "Most ionising"
          ]
        },
        {
          "label": "Beta",
          "items": [
            "Fast electron",
            "Stopped by aluminium"
          ]
        },
        {
          "label": "Gamma",
          "items": [
            "Electromagnetic wave",
            "Reduced by thick lead",
            "Least ionising"
          ]
        },
        {
          "label": "Extended and O Level",
          "items": [
            "α and β bend in fields",
            "γ goes straight"
          ]
        },
        {
          "label": "Extended only",
          "items": [
            "Ionising depends on KE and charge"
          ]
        }
      ]
    },
    "flashcards": [
      {
        "front": "What is an alpha particle?",
        "back": "A helium nucleus: 2 protons and 2 neutrons."
      },
      {
        "front": "What is a beta particle?",
        "back": "A fast-moving electron from the nucleus."
      },
      {
        "front": "What is gamma radiation?",
        "back": "An electromagnetic wave with no mass and no charge."
      },
      {
        "front": "What stops alpha radiation?",
        "back": "A sheet of paper (or a few cm of air)."
      },
      {
        "front": "What stops beta radiation?",
        "back": "A few millimetres of aluminium."
      },
      {
        "front": "What reduces gamma radiation?",
        "back": "Several centimetres of lead or thick concrete."
      },
      {
        "front": "Which radiation is the most ionising?",
        "back": "Alpha."
      },
      {
        "front": "(Extended and O Level) Which way does beta bend between charged plates?",
        "back": "Strongly towards the positive plate."
      },
      {
        "front": "(Extended and O Level) Why does gamma not bend in a field?",
        "back": "It has no charge."
      },
      {
        "front": "(Extended only) Why is alpha the most ionising?",
        "back": "It has the largest charge (+2) and is slow and heavy, so it ionises with many atoms."
      }
    ]
  },
  "5.2.3": {
    "mindMap": {
      "centre": "Radioactive decay",
      "branches": [
        {
          "label": "Decay",
          "items": [
            "Spontaneous",
            "Random"
          ]
        },
        {
          "label": "Changes",
          "items": [
            "α and β change the element",
            "γ does not"
          ]
        },
        {
          "label": "Extended and O Level",
          "items": [
            "α: A down 4, Z down 2",
            "β: A same, Z up 1"
          ]
        },
        {
          "label": "Extended only",
          "items": [
            "Too many neutrons or too heavy",
            "Neutron becomes proton + electron"
          ]
        }
      ]
    },
    "flashcards": [
      {
        "front": "What does random mean for radioactive decay?",
        "back": "You cannot predict which nucleus will decay next, or when."
      },
      {
        "front": "What does spontaneous mean for radioactive decay?",
        "back": "Nothing outside makes it happen, and heating or pressure does not change it."
      },
      {
        "front": "Which emissions change the element?",
        "back": "Alpha and beta."
      },
      {
        "front": "(Extended and O Level) What happens to A and Z in alpha decay?",
        "back": "A goes down by 4 and Z goes down by 2."
      },
      {
        "front": "(Extended and O Level) What happens to A and Z in beta decay?",
        "back": "A stays the same and Z goes up by 1."
      },
      {
        "front": "(Extended and O Level) Radium-226 (Z = 88) emits an alpha particle. What are A and Z of the new nucleus?",
        "back": "A = 222 and Z = 86 (radon)."
      },
      {
        "front": "(Extended only) What happens inside the nucleus in beta decay?",
        "back": "A neutron changes into a proton and an electron; the electron is emitted."
      }
    ]
  },
  "5.2.4": {
    "mindMap": {
      "centre": "Half-life",
      "branches": [
        {
          "label": "Meaning",
          "items": [
            "Time for half the nuclei to decay",
            "Count rate halves too"
          ]
        },
        {
          "label": "Calculating",
          "items": [
            "Count halvings",
            "Half-life = time ÷ halvings"
          ]
        },
        {
          "label": "Extended and O Level",
          "items": [
            "Choose by radiation type",
            "Choose by half-life"
          ]
        },
        {
          "label": "Extended only",
          "items": [
            "Subtract background first"
          ]
        },
        {
          "label": "O Level only",
          "items": [
            "Carbon-14 dating",
            "Half-life 5700 years"
          ]
        }
      ]
    },
    "flashcards": [
      {
        "front": "Define half-life.",
        "back": "The time taken for half the nuclei of that isotope in any sample to decay."
      },
      {
        "front": "80 g of an isotope has a half-life of 5 days. How much is left after 15 days?",
        "back": "3 half-lives, so 80, 40, 20, 10 g. Answer: 10 g."
      },
      {
        "front": "A count rate falls from 640 to 40 counts/min in 12 minutes. Find the half-life.",
        "back": "4 halvings in 12 minutes, so 3 minutes."
      },
      {
        "front": "(Extended and O Level) Why does a smoke alarm use an alpha source?",
        "back": "Alpha ionises the air strongly but is easily stopped, so it is safe; its long half-life means no replacing."
      },
      {
        "front": "(Extended and O Level) Why is a beta source used to check paper thickness?",
        "back": "Beta is partly absorbed by paper, so the count rate changes when the thickness changes."
      },
      {
        "front": "(Extended and O Level) Why do medical tracers have short half-lives?",
        "back": "So little radioactive material stays in the patient's body."
      },
      {
        "front": "(Extended only) Why must you subtract background before finding half-life?",
        "back": "Background does not halve, so including it gives the wrong half-life."
      },
      {
        "front": "(O Level only) Ancient wood has 1/4 of the carbon-14 activity of living wood. How old is it?",
        "back": "2 half-lives, so 2 × 5700 = 11 400 years."
      }
    ]
  },
  "5.2.5": {
    "mindMap": {
      "centre": "Safety precautions",
      "branches": [
        {
          "label": "Dangers",
          "items": [
            "Kills cells",
            "Mutations",
            "Cancer"
          ]
        },
        {
          "label": "Handling",
          "items": [
            "Long tongs",
            "Lead-lined box",
            "Point away from people"
          ]
        },
        {
          "label": "Extended and O Level",
          "items": [
            "Less time",
            "More distance",
            "Shielding"
          ]
        }
      ]
    },
    "flashcards": [
      {
        "front": "Name three effects of ionising radiation on living things.",
        "back": "Cell death, mutations and cancer."
      },
      {
        "front": "How should a radioactive source be stored?",
        "back": "In a lead-lined box, labelled, and locked away."
      },
      {
        "front": "How should a radioactive source be moved?",
        "back": "With long tongs, held away from the body and never pointed at anyone."
      },
      {
        "front": "Why is alpha most dangerous inside the body?",
        "back": "It is strongly ionising and all its energy is absorbed by nearby cells."
      },
      {
        "front": "(Extended and O Level) Name three ways to reduce exposure.",
        "back": "Spend less time near the source, keep a greater distance, and use shielding such as lead."
      }
    ]
  },
  "6.1.1": {
    "mindMap": {
      "centre": "The Earth",
      "branches": [
        {
          "label": "Spinning",
          "items": [
            "Once in about 24 hours",
            "Gives day and night",
            "Sun seems to move east to west"
          ]
        },
        {
          "label": "Orbiting the Sun",
          "items": [
            "Once in about 365 days",
            "Tilted axis gives seasons"
          ]
        },
        {
          "label": "The Moon",
          "items": [
            "Orbits about once a month",
            "Reflects sunlight",
            "Gives phases"
          ]
        },
        {
          "label": "Light from the Sun",
          "items": [
            "About 500 s to reach Earth"
          ]
        },
        {
          "label": "Extended and O Level",
          "items": [
            "Orbit is a near-circular ellipse",
            "v = 2πr ÷ T"
          ]
        }
      ]
    },
    "flashcards": [
      {
        "front": "What causes day and night?",
        "back": "The Earth spinning on its axis once in about 24 hours. The half facing the Sun has day."
      },
      {
        "front": "Why does the Sun seem to move across the sky?",
        "back": "The Earth is rotating, so the Sun appears to rise in the east and set in the west."
      },
      {
        "front": "How long does the Earth take to orbit the Sun?",
        "back": "About 365 days (one year)."
      },
      {
        "front": "What causes the seasons?",
        "back": "The Earth's tilted axis: each hemisphere leans towards the Sun for part of the year (summer) and away for part (winter)."
      },
      {
        "front": "How long does the Moon take to orbit the Earth?",
        "back": "About one month."
      },
      {
        "front": "Why does the Moon have phases?",
        "back": "As it orbits, we see different amounts of the half of the Moon that is lit by the Sun."
      },
      {
        "front": "How long does light from the Sun take to reach the Earth?",
        "back": "About 500 s (just over 8 minutes)."
      },
      {
        "front": "(Extended and O Level) Write the equation for average orbital speed.",
        "back": "v = 2πr ÷ T, where r is the average orbital radius and T is the orbital period."
      },
      {
        "front": "(Extended and O Level) The Earth orbits at 1.5 × 10¹¹ m in 3.15 × 10⁷ s. Find its orbital speed.",
        "back": "v = 2π × 1.5 × 10¹¹ ÷ 3.15 × 10⁷ = 3.0 × 10⁴ m/s."
      }
    ]
  },
  "6.1.2": {
    "mindMap": {
      "centre": "The Solar System",
      "branches": [
        {
          "label": "Members",
          "items": [
            "One star: the Sun",
            "Eight planets",
            "Minor planets: dwarf planets, asteroids",
            "Moons and comets"
          ]
        },
        {
          "label": "Gravity",
          "items": [
            "Surface gravity depends on mass",
            "Weaker further away",
            "Sun's gravity keeps planets in orbit"
          ]
        },
        {
          "label": "IGCSE only",
          "items": [
            "Inner: small and rocky",
            "Outer: large and gaseous",
            "Accretion model"
          ]
        },
        {
          "label": "Extended and O Level",
          "items": [
            "Period rises with distance",
            "Orbital speed falls with distance"
          ]
        },
        {
          "label": "Extended only",
          "items": [
            "Elliptical orbits, Sun off-centre",
            "Faster when nearer the Sun"
          ]
        }
      ]
    },
    "flashcards": [
      {
        "front": "Name the eight planets in order from the Sun.",
        "back": "Mercury, Venus, Earth, Mars, Jupiter, Saturn, Uranus, Neptune."
      },
      {
        "front": "Where is the asteroid belt?",
        "back": "Between Mars and Jupiter."
      },
      {
        "front": "What type of object is Pluto?",
        "back": "A dwarf planet (a minor planet)."
      },
      {
        "front": "What does the gravitational field strength at a planet's surface depend on?",
        "back": "The planet's mass."
      },
      {
        "front": "What force keeps the planets in orbit?",
        "back": "The gravitational attraction of the Sun."
      },
      {
        "front": "How long does light take to travel 7.8 × 10¹¹ m to Jupiter?",
        "back": "7.8 × 10¹¹ ÷ 3.0 × 10⁸ = 2600 s (about 43 minutes)."
      },
      {
        "front": "(IGCSE only) Why are the inner planets small and rocky?",
        "back": "Near the young Sun it was hot, so only rock and metal could stay solid and clump together."
      },
      {
        "front": "(IGCSE only) Why are the outer planets large and gaseous?",
        "back": "Far from the Sun it was cold, so more solid material formed; large cores pulled in lots of hydrogen and helium gas."
      },
      {
        "front": "(Extended and O Level) How does a planet's orbital speed change with distance from the Sun?",
        "back": "It decreases, because the Sun's gravitational field gets weaker."
      },
      {
        "front": "(Extended and O Level) Why is Venus hotter than Mercury?",
        "back": "Its thick carbon dioxide atmosphere traps heat."
      },
      {
        "front": "(Extended only) Where is the Sun in an elliptical orbit?",
        "back": "Off-centre, near one end, not at the centre."
      },
      {
        "front": "(Extended only) Why does a comet speed up as it nears the Sun?",
        "back": "Its gravitational potential energy decreases and, since total energy is conserved, its kinetic energy increases."
      }
    ]
  },
  "6.2.1": {
    "mindMap": {
      "centre": "The Sun as a star",
      "branches": [
        {
          "label": "What it is",
          "items": [
            "A medium-sized star",
            "Mostly hydrogen and helium"
          ]
        },
        {
          "label": "Radiation",
          "items": [
            "Infrared",
            "Visible light",
            "Ultraviolet"
          ]
        },
        {
          "label": "Extended and O Level",
          "items": [
            "Nuclear fusion",
            "Hydrogen fuses into helium"
          ]
        }
      ]
    },
    "flashcards": [
      {
        "front": "What kind of star is the Sun?",
        "back": "A medium-sized star."
      },
      {
        "front": "What is the Sun mostly made of?",
        "back": "Hydrogen and helium."
      },
      {
        "front": "In which three parts of the spectrum does the Sun give out most of its energy?",
        "back": "Infrared, visible light and ultraviolet."
      },
      {
        "front": "(Extended and O Level) What powers stars?",
        "back": "Nuclear reactions that release energy."
      },
      {
        "front": "(Extended and O Level) What reaction happens in the core of a stable star?",
        "back": "Nuclear fusion of hydrogen into helium."
      }
    ]
  },
  "6.2.2": {
    "mindMap": {
      "centre": "Stars",
      "branches": [
        {
          "label": "Galaxies",
          "items": [
            "Many billions of stars",
            "Sun is in the Milky Way",
            "Other stars much further away"
          ]
        },
        {
          "label": "Light-year",
          "items": [
            "Distance light travels in a vacuum in one year",
            "A distance, not a time"
          ]
        },
        {
          "label": "Extended and O Level",
          "items": [
            "Nebula, protostar, stable star",
            "Red giant: planetary nebula and white dwarf",
            "Red supergiant: supernova",
            "Neutron star or black hole"
          ]
        },
        {
          "label": "Extended only",
          "items": [
            "1 light-year = 9.5 × 10¹⁵ m"
          ]
        }
      ]
    },
    "flashcards": [
      {
        "front": "What is a galaxy?",
        "back": "A huge group of many billions of stars held together by gravity."
      },
      {
        "front": "Which galaxy is the Sun in?",
        "back": "The Milky Way."
      },
      {
        "front": "Define a light-year.",
        "back": "The distance light travels through a vacuum in one year."
      },
      {
        "front": "Is a light-year a unit of time or distance?",
        "back": "Distance."
      },
      {
        "front": "(Extended and O Level) What does a star form from?",
        "back": "A cloud of interstellar gas and dust containing hydrogen."
      },
      {
        "front": "(Extended and O Level) What is a protostar?",
        "back": "A cloud of gas and dust collapsing under gravity and heating up, before it becomes a star."
      },
      {
        "front": "(Extended and O Level) Why is a stable star stable?",
        "back": "The inward pull of gravity is balanced by the outward pressure from the high temperature in its core."
      },
      {
        "front": "(Extended and O Level) What happens to a less massive star like the Sun at the end?",
        "back": "It becomes a red giant, then forms a planetary nebula with a white dwarf at its centre."
      },
      {
        "front": "(Extended and O Level) What happens to a more massive star at the end?",
        "back": "It becomes a red supergiant, explodes as a supernova, and leaves a neutron star or a black hole."
      },
      {
        "front": "(Extended and O Level) What can form from the nebula left by a supernova?",
        "back": "New stars with orbiting planets."
      },
      {
        "front": "(Extended only) What is 1 light-year in metres?",
        "back": "9.5 × 10¹⁵ m."
      },
      {
        "front": "(Extended only) A star is 4.2 light-years away. How far is that in metres?",
        "back": "4.2 × 9.5 × 10¹⁵ = 4.0 × 10¹⁶ m."
      }
    ]
  },
  "6.2.3": {
    "mindMap": {
      "centre": "The Universe",
      "branches": [
        {
          "label": "Galaxies",
          "items": [
            "Milky Way is one of billions",
            "About 100 000 light-years across"
          ]
        },
        {
          "label": "Redshift",
          "items": [
            "Longer observed wavelength",
            "Source moving away"
          ]
        },
        {
          "label": "Evidence",
          "items": [
            "Universe is expanding",
            "Supports the Big Bang"
          ]
        },
        {
          "label": "Extended and O Level",
          "items": [
            "Further galaxies: bigger redshift",
            "Further galaxies: faster"
          ]
        },
        {
          "label": "Extended only",
          "items": [
            "CMBR",
            "H₀ = v ÷ d",
            "Age ≈ 1 ÷ H₀"
          ]
        }
      ]
    },
    "flashcards": [
      {
        "front": "About how wide is the Milky Way?",
        "back": "About 100 000 light-years."
      },
      {
        "front": "Define redshift.",
        "back": "An increase in the observed wavelength of electromagnetic radiation from stars and galaxies that are moving away."
      },
      {
        "front": "What does redshift from distant galaxies show?",
        "back": "They are moving away, so the Universe is expanding. This supports the Big Bang theory."
      },
      {
        "front": "What is the Big Bang theory?",
        "back": "The Universe began from a single, extremely hot and dense point and has been expanding ever since."
      },
      {
        "front": "(Extended and O Level) How does redshift change with a galaxy's distance?",
        "back": "The further away the galaxy, the greater its redshift and the faster it is moving away."
      },
      {
        "front": "(Extended only) What is the cosmic microwave background radiation?",
        "back": "Microwave radiation from every direction, produced soon after the Universe began and stretched to microwave wavelengths as the Universe expanded."
      },
      {
        "front": "(Extended only) How is the distance to a far galaxy found?",
        "back": "From the brightness of a supernova in that galaxy."
      },
      {
        "front": "(Extended only) Define the Hubble constant.",
        "back": "The ratio of a galaxy's recession speed to its distance: H₀ = v ÷ d."
      },
      {
        "front": "(Extended only) What is the current estimate of H₀?",
        "back": "2.2 × 10⁻¹⁸ per second."
      },
      {
        "front": "(Extended only) How do you estimate the age of the Universe?",
        "back": "Age ≈ 1 ÷ H₀, about 4.5 × 10¹⁷ s or 14 billion years."
      }
    ]
  }
};

export function getPhysicsRevision(topic: string): TopicRevision | null {
  return PHYSICS_REVISION[topic] ?? null;
}
