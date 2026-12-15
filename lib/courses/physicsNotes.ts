// Cambridge Physics (O Level 5054 and IGCSE 0625) notes, original material
// written for EduForEveryone. Keyed by IGCSE 0625 topic number (see physicsSyllabus.ts).
// Independent material: not produced or endorsed by Cambridge University Press & Assessment.
//
// SERVER-ONLY: import this file only from server components (page.tsx files).
//
// Format: the Markdown subset rendered by components/courses/NotesContent.tsx.
// Rules: plain English for 13 to 15 year olds, real-life examples solved step by
// step, no em dashes, en dashes or arrows. Content that is not for every syllabus
// sits under a "> Extended and O Level only", "> O Level only" or similar box.
//
// GENERATED from one Markdown file per topic. Edit the text here directly if needed.

export const PHYSICS_NOTES: Record<string, string> = {
  "1.1": `## What you need to know

- How to measure **length** with rulers and tapes, and **volume** with a measuring cylinder.
- How to find the volume of an odd-shaped solid by **displacement**.
- How to measure **time** with clocks, stopwatches and digital timers.
- How to get an accurate value for something very small or very quick by **measuring many** and dividing, for example the period of a pendulum.
- Extended and O Level: **scalars** and **vectors**, and how to find the **resultant** of two vectors at right angles.
- O Level only: how to read a **micrometer screw gauge**.

## Key words

| Word | Meaning |
|---|---|
| Physical quantity | Something you can measure, such as length, mass or time |
| Unit | What the number is measured in, such as metres (m) or seconds (s) |
| Measuring cylinder | A tall see-through container with a scale, for measuring liquid volume |
| Meniscus | The curved surface of a liquid in a narrow tube |
| Parallax error | A wrong reading caused by looking at a scale from an angle |
| Displacement | Pushing water out of the way. The water level rises by the volume of the object |
| Oscillation | One complete swing, there and back |
| Period | The time for one complete oscillation |

## Quantities and units

Every measurement has two parts: a **number** and a **unit**. "The table is 1.5" means nothing. "The table is 1.5 m long" tells you everything.

| Quantity | Unit | Symbol |
|---|---|---|
| Length | metre | m |
| Mass | kilogram | kg |
| Time | second | s |
| Volume | cubic metre or cubic centimetre | m³, cm³ |

Prefixes make units bigger or smaller.

| Prefix | Symbol | Means | Example |
|---|---|---|---|
| mega | M | × 1 000 000 | 1 MJ = 1 000 000 J |
| kilo | k | × 1000 | 1 km = 1000 m |
| centi | c | ÷ 100 | 1 cm = 0.01 m |
| milli | m | ÷ 1000 | 1 mm = 0.001 m |

> Volume has its own units too: 1 cm³ = 1 ml, and 1000 cm³ = 1 dm³ = 1 litre.

## Measuring length

![Reading a ruler with the eye straight above the mark, and reading a measuring cylinder at the bottom of the meniscus](/images/physics/1-1-reading-scales.svg)

Use a **ruler** for lengths up to about 1 m, and a **tape measure** for longer lengths, such as the length of a room.

To read a ruler correctly:

1. Put the zero mark at one end of the object. If the end of the ruler is worn, start at another mark (such as 1.0 cm) and subtract it at the end.
2. Look **straight down** at the scale, not from the side. Looking from an angle gives a parallax error.
3. Read the scale at the other end of the object.

**Problem:** A pencil lies along a ruler. One end is at 2.0 cm and the other end is at 14.6 cm. How long is the pencil?

1. The pencil does not start at zero, so subtract the start reading from the end reading.
2. Length = 14.6 - 2.0 = 12.6 cm.

**Answer:** 12.6 cm

> A ruler marked in millimetres can be read to about the nearest half millimetre. Always say what unit you used.

## Measuring volume

### Liquids

Pour the liquid into a **measuring cylinder** and read the scale.

1. Stand the cylinder on a flat table.
2. Bend down so your eye is **level** with the liquid surface.
3. Read the scale at the **bottom of the meniscus** (the curve) for water.

### Odd-shaped solids: displacement

You cannot measure the sides of a stone with a ruler. Instead, put it in water and see how far the water rises.

![A measuring cylinder showing 30 cm³ of water, then 42 cm³ after a stone is added](/images/physics/1-1-displacement.svg)

**Problem:** A measuring cylinder has 30 cm³ of water. A stone is lowered in gently and the level rises to 42 cm³. What is the volume of the stone?

1. The stone pushes away (displaces) its own volume of water.
2. Volume of stone = new reading - starting reading = 42 - 30 = 12 cm³.

**Answer:** 12 cm³

> The object must sink completely, and no water must splash out. Lower it in on a thread.

### Real-life example: how much space does an egg take up?

Amina puts 200 cm³ of water in a jug with a scale. She lowers in an egg, and the level goes up to 255 cm³.

**Problem:** What is the volume of the egg?

1. Volume of egg = 255 - 200 = 55 cm³.

**Answer:** 55 cm³

## Measuring time

| Instrument | Good for |
|---|---|
| Clock or watch | Long times, such as minutes or hours |
| Stopwatch | Times of a few seconds or more |
| Digital timer with light gates | Very short times, such as a ball falling through a gate |

> When you use a stopwatch, your **reaction time** (about 0.2 s) adds an error at the start and at the stop. This matters a lot for short times.

## Measuring many to get one small value

Some things are too small or too quick to measure once with good accuracy. The trick is to **measure lots of them together, then divide**.

### Thickness of one sheet of paper

**Problem:** A pile of 500 sheets of paper is 5.0 cm thick. How thick is one sheet?

1. Measure the whole pile: 5.0 cm.
2. Divide by the number of sheets: 5.0 ÷ 500 = 0.010 cm.
3. Change to millimetres: 0.010 cm = 0.10 mm.

**Answer:** 0.10 mm

### The period of a pendulum

![A pendulum swinging from one side to the other and back, which is one oscillation](/images/physics/1-1-pendulum.svg)

One **oscillation** is a full swing: from one side, across to the other side, and back again. The **period** is the time for one oscillation.

**Problem:** A student times 20 oscillations of a pendulum and gets 32.0 s. What is the period?

1. Time for 20 oscillations = 32.0 s.
2. Period = 32.0 ÷ 20 = 1.60 s.

**Answer:** 1.60 s

Why time 20 swings, not 1?

1. Your reaction time error (about 0.2 s) happens only twice, at the start and the stop, however many swings you time.
2. Spread over 20 swings, that error becomes tiny for each swing.
3. Repeat the whole measurement and take the **average** for an even better value.

> Start timing as the bob passes the **middle** (lowest point) of the swing. It moves fastest there, so it is easiest to see exactly when it passes.

### Real-life example: how thick is a coin?

A stack of 10 coins is 18 mm tall.

**Problem:** How thick is one coin?

1. Thickness of one coin = 18 ÷ 10 = 1.8 mm.

**Answer:** 1.8 mm

## Extended and O Level: scalars and vectors

> **Extended and O Level only.** IGCSE Core students can skip from here to Common mistakes.

### More prefixes

| Prefix | Symbol | Means | Example |
|---|---|---|---|
| giga | G | × 1 000 000 000 | 1 GW = 1 000 000 000 W |
| micro | µ | ÷ 1 000 000 | 1 µs = 0.000 001 s |
| nano | n | ÷ 1 000 000 000 | 1 nm = 0.000 000 001 m |

### Scalars and vectors

A **scalar** has size (magnitude) only. A **vector** has size **and** direction.

| Scalars (size only) | Vectors (size and direction) |
|---|---|
| distance | displacement |
| speed | velocity |
| time | force |
| mass | weight |
| energy | acceleration |
| temperature | momentum |
| | electric field strength |
| | gravitational field strength |

> "The car is moving at 20 m/s" is a **speed** (scalar). "The car is moving at 20 m/s north" is a **velocity** (vector).

### Adding two vectors at right angles

When two forces (or two velocities) act at right angles, the **resultant** is the single vector that has the same effect as both together. Draw them nose to tail: the resultant goes from the start of the first to the end of the second.

![A 3 N force east and a 4 N force north drawn nose to tail, with the 5 N resultant](/images/physics/1-1-resultant.svg)

**Problem:** A box is pulled with a force of 3 N to the east and 4 N to the north. Find the size and direction of the resultant force.

1. The two forces are at right angles, so they make a right-angled triangle. The resultant is the hypotenuse.
2. Size: R² = 3² + 4² = 9 + 16 = 25, so R = 5 N.
3. Direction: tan θ = 4 ÷ 3 = 1.333, so θ = 53.1° (to 1 d.p.), measured from east towards north.

**Answer:** 5 N at 53.1° north of east

You can also do this with a **scale drawing**:

1. Choose a scale, such as 1 cm for 1 N.
2. Draw a 3 cm arrow to the east, then a 4 cm arrow north from its tip.
3. Draw the resultant from the start to the end, measure it (5.0 cm, so 5 N) and measure the angle with a protractor.

### Real-life example: crossing a river

A boat heads straight across a river at 4 m/s. The river current pushes it downstream at 3 m/s.

**Problem:** How fast is the boat really moving, and at what angle to its heading?

1. The two velocities are at right angles.
2. Speed = √(4² + 3²) = √25 = 5 m/s.
3. Angle from the heading: tan θ = 3 ÷ 4 = 0.75, so θ = 36.9° downstream.

**Answer:** 5 m/s, at 36.9° downstream from straight across

### Real-life example: a plane in a crosswind

A plane flies north at 200 m/s. A wind blows east at 50 m/s.

**Problem:** Find the plane's resultant velocity.

1. Size = √(200² + 50²) = √42 500 = 206 m/s (to 3 s.f.).
2. Direction: tan θ = 50 ÷ 200 = 0.25, so θ = 14.0° east of north.

**Answer:** 206 m/s at 14.0° east of north

## O Level only: the micrometer screw gauge

> **O Level only.** IGCSE students can skip from here to Common mistakes.

A **micrometer screw gauge** measures small lengths, such as the diameter of a wire, to 0.01 mm. A ruler can only manage about 0.5 mm.

![A micrometer screw gauge showing 5.5 mm on the main scale and 28 on the thimble scale](/images/physics/1-1-micrometer.svg)

To read it:

1. Read the **main scale** (on the sleeve) up to the edge of the thimble. Each line is 0.5 mm.
2. Read the **thimble scale** at the line on the sleeve. Each mark is 0.01 mm.
3. Add the two readings.

**Problem:** The main scale shows 5.5 mm. The thimble line is at 28. What is the reading?

1. Main scale = 5.5 mm.
2. Thimble = 28 × 0.01 = 0.28 mm.
3. Total = 5.5 + 0.28 = 5.78 mm.

**Answer:** 5.78 mm

> Before measuring, close the jaws gently and check the reading is zero. If it reads 0.02 mm when closed, that is a **zero error**: subtract 0.02 mm from every reading.

Use the **ratchet** to close the jaws on the object. It slips when the grip is just right, so you never squash the object.

## Common mistakes

- Forgetting the unit, or using the wrong one (such as writing cm when you measured in mm).
- Reading a scale from an angle (parallax error), or reading the top of the meniscus instead of the bottom.
- Forgetting to subtract the start reading when the object does not start at zero.
- Dividing by the wrong number: 20 oscillations in 32 s gives 1.6 s, not 32 × 20.
- Counting half a swing as one oscillation.

## Exam tips

- When asked how to improve accuracy, the answer is usually: **measure many and divide**, or **repeat and take an average**.
- For any reading, mention keeping your eye level with the scale to avoid parallax.
- Write the measuring instrument and its smallest division when you describe an experiment, for example "a metre rule marked in millimetres".`,
};

export function getPhysicsNotes(topic: string): string | undefined {
  return PHYSICS_NOTES[topic];
}
