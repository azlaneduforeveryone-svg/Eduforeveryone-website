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
  "1.2": `## What you need to know

- What **speed** and **velocity** mean, and how to use speed = distance ÷ time.
- How to work out **average speed** for a whole journey.
- How to draw and read **distance-time graphs**, and get the speed from the gradient.
- How to draw and read **speed-time graphs**, and get the distance from the area under the line.
- That things falling near the Earth speed up at about **9.8 m/s²**.
- Extended and O Level: **acceleration**, deceleration as a negative acceleration, acceleration from a speed-time graph, constant and changing acceleration, and falling with air resistance (**terminal velocity**).

## Key words

| Word | Meaning |
|---|---|
| Speed | Distance travelled per unit time (how far you go each second) |
| Velocity | Speed in a given direction |
| Displacement | Distance in a straight line from the start, in a given direction |
| Average speed | Total distance travelled ÷ total time taken |
| Gradient | How steep a line is: the change up the graph ÷ the change along it |
| Acceleration | Change in velocity per unit time |
| Deceleration | Slowing down. It is a negative acceleration |
| Free fall | Falling with only gravity acting, no air resistance |
| Terminal velocity | The top, steady speed of a falling object, when air resistance balances its weight |

## Speed

**Speed** is the distance travelled per unit time. In other words, how many metres you cover each second.

> **speed = distance ÷ time**, or **v = s ÷ t**

| Symbol | Means | Unit |
|---|---|---|
| v | speed | metres per second (m/s) |
| s | distance (some books write d) | metres (m) |
| t | time | seconds (s) |

You can turn the equation round: **distance = speed × time** (s = v × t) and **time = distance ÷ speed** (t = s ÷ v).

**Problem:** A runner finishes a 100 m race in 12.5 s. What is her speed?

1. Write the equation: v = s ÷ t.
2. Put in the numbers: v = 100 ÷ 12.5.
3. Work it out: v = 8 m/s.

**Answer:** 8 m/s

### Real-life example: how far does a bus go?

A bus drives along a straight road at 15 m/s for 40 s.

**Problem:** How far does it travel?

1. Distance = speed × time.
2. Distance = 15 × 40 = 600 m.

**Answer:** 600 m

### Changing km/h into m/s

Car speeds are usually given in kilometres per hour (km/h). Physics questions often want metres per second.

1. 1 km = 1000 m and 1 hour = 3600 s.
2. So 1 km/h = 1000 ÷ 3600 m/s. That means you **divide by 3.6**.
3. Example: 72 km/h ÷ 3.6 = 20 m/s.

## Velocity

**Velocity** is speed in a given direction. "20 m/s" is a speed. "20 m/s north" is a velocity.

Speed is a **scalar** (size only). Velocity is a **vector** (size and direction).

O Level defines velocity as the **change in displacement per unit time**. Displacement is the straight-line distance from where you started, in a direction. Both definitions mean the same thing for motion in a straight line.

### Real-life example: one lap of a running track

You run one full lap of a 400 m track in 80 s and finish where you started.

| | Distance | Displacement |
|---|---|---|
| After one lap | 400 m | 0 m (you are back at the start) |

1. Average speed = 400 ÷ 80 = 5 m/s.
2. Average velocity = displacement ÷ time = 0 ÷ 80 = 0 m/s.

**Answer:** Your average speed is 5 m/s, but your average velocity is 0 m/s, because you ended up where you began.

## Average speed

On a real journey your speed keeps changing. You speed up, slow down and stop. The **average speed** treats the whole trip as one.

> **average speed = total distance travelled ÷ total time taken**

### Real-life example: a family road trip

A family drives 120 km in 1.5 h, stops for 30 minutes for lunch, then drives another 60 km in 1 h.

**Problem:** What is the average speed for the whole trip?

1. Total distance = 120 + 60 = 180 km.
2. Total time = 1.5 h + 0.5 h (the stop counts) + 1 h = 3 h.
3. Average speed = 180 ÷ 3 = 60 km/h.

**Answer:** 60 km/h

> The lunch stop is part of the total time. Leaving it out is one of the most common mistakes.

## Distance-time graphs

A **distance-time graph** shows how far something has gone at each moment. Time goes along the bottom, distance goes up the side.

![Four distance-time graphs: a flat line for at rest, a straight sloping line for constant speed, a curve getting steeper for speeding up, and a curve getting flatter for slowing down](/images/physics/1-2-dt-shapes.svg)

| Shape of the line | What the object is doing |
|---|---|
| Flat (horizontal) | At rest, not moving |
| Straight and sloping | Moving at a constant speed |
| Steeper straight line | Moving at a faster constant speed |
| Curve getting steeper | Speeding up (accelerating) |
| Curve getting flatter | Slowing down (decelerating) |

The **gradient** (steepness) of a distance-time graph is the **speed**.

1. Pick a straight part of the line.
2. Find how much the distance goes up (the rise).
3. Find how much time passes (the run).
4. Speed = rise ÷ run.

### Real-life example: a walk to the shop

![A distance-time graph of a walk: 150 m in the first 100 s, a stop from 100 s to 200 s, then 300 m more by 300 s](/images/physics/1-2-dt-walk.svg)

**Problem:** Use the graph to find the speed in each part of the trip.

1. Part A, 0 to 100 s: rise = 150 m, run = 100 s. Speed = 150 ÷ 100 = 1.5 m/s.
2. Part B, 100 to 200 s: the line is flat. Speed = 0 m/s (at rest, maybe chatting with a friend).
3. Part C, 200 to 300 s: rise = 450 − 150 = 300 m, run = 100 s. Speed = 300 ÷ 100 = 3 m/s (jogging).

**Answer:** 1.5 m/s, then at rest, then 3 m/s. Part C is steepest, so it is the fastest part.

To check, the average speed for the whole trip = 450 ÷ 300 = 1.5 m/s.

## Speed-time graphs

A **speed-time graph** shows how fast something is going at each moment. Time goes along the bottom, speed goes up the side.

![Four speed-time graphs: a line along the time axis for at rest, a flat line for constant speed, a line going up for speeding up, and a line going down for slowing down](/images/physics/1-2-st-shapes.svg)

| Shape of the line | What the object is doing |
|---|---|
| Flat, along the time axis (speed = 0) | At rest |
| Flat, above the axis | Moving at a constant speed |
| Sloping up | Speeding up (accelerating) |
| Sloping down | Slowing down (decelerating) |

> Watch out: on a speed-time graph a **flat line means constant speed**, not stopped. On a distance-time graph a flat line means stopped.

The **area under a speed-time graph** is the **distance travelled**. Split the area into rectangles and triangles:

1. Rectangle area = base × height.
2. Triangle area = ½ × base × height.
3. Add up all the areas.

### Real-life example: a car between traffic lights

![A speed-time graph of a car: speeding up from 0 to 20 m/s in 10 s, steady at 20 m/s until 30 s, then slowing to 0 at 40 s, with the three areas shaded](/images/physics/1-2-st-car.svg)

**Problem:** How far does the car travel in the 40 s?

1. Area A (speeding up, a triangle) = ½ × 10 × 20 = 100 m.
2. Area B (steady speed, a rectangle) = 20 × 20 = 400 m.
3. Area C (slowing down, a triangle) = ½ × 10 × 20 = 100 m.
4. Total distance = 100 + 400 + 100 = 600 m.

**Answer:** 600 m. The average speed is 600 ÷ 40 = 15 m/s.

## Falling: the acceleration of free fall

Drop a stone and it speeds up as it falls. Near the Earth's surface, without air resistance, every falling object speeds up at the same rate: **about 9.8 m/s every second**.

This is called the **acceleration of free fall**, **g**, and it is approximately **9.8 m/s²**. It is roughly constant close to the Earth's surface.

| Time falling (s) | Speed without air resistance (m/s) |
|---|---|
| 0 | 0 |
| 1 | 9.8 |
| 2 | 19.6 |
| 3 | 29.4 |

> Without air, a feather and a hammer dropped together land at the same time. Astronauts showed this on the Moon in 1971.

## Extended and O Level: acceleration

> **Extended and O Level only.** IGCSE Core students can skip from here to Common mistakes.

### What acceleration is

**Acceleration** is the change in velocity per unit time. It tells you how much faster you get each second.

> **acceleration = change in velocity ÷ time taken**, or **a = Δv ÷ Δt**

| Symbol | Means | Unit |
|---|---|---|
| a | acceleration | metres per second squared (m/s²) |
| Δv | change in velocity (final − starting) | m/s |
| Δt | time taken for the change | s |

The symbol Δ (delta) just means "change in".

**Problem:** A car speeds up from rest to 24 m/s in 8 s. What is its acceleration?

1. Change in velocity Δv = 24 − 0 = 24 m/s.
2. Time Δt = 8 s.
3. a = 24 ÷ 8 = 3 m/s².

**Answer:** 3 m/s². The car gets 3 m/s faster every second.

### Deceleration: a negative acceleration

When something slows down, its velocity gets smaller, so Δv is negative. A **deceleration is a negative acceleration**.

**Problem:** A cyclist moving at 12 m/s brakes and stops in 4 s. Find the acceleration.

1. Δv = final − starting = 0 − 12 = −12 m/s.
2. a = −12 ÷ 4 = −3 m/s².

**Answer:** −3 m/s². You can also say the deceleration is 3 m/s².

### Acceleration from a speed-time graph

The **gradient of a speed-time graph** is the **acceleration**. Use the car graph above.

1. 0 to 10 s: gradient = 20 ÷ 10 = 2 m/s² (speeding up).
2. 10 to 30 s: the line is flat, so gradient = 0. Acceleration = 0 (steady speed).
3. 30 to 40 s: gradient = (0 − 20) ÷ 10 = −2 m/s² (slowing down).

A steeper line means a bigger acceleration. A line sloping down means a negative acceleration.

### Constant and changing acceleration

**Constant (uniform) acceleration:** the speed goes up by the same amount every second. The speed-time graph is a **straight line**.

**Changing (non-uniform) acceleration:** the speed goes up by different amounts each second. The speed-time graph is a **curve**.

![Two speed-time curves: one getting steeper, where the acceleration is increasing, and one getting flatter, where the acceleration is decreasing](/images/physics/1-2-st-changing.svg)

You can also tell from data. Look at how much the speed changes each second.

| Time (s) | 0 | 1 | 2 | 3 | 4 |
|---|---|---|---|---|---|
| Speed of train (m/s) | 0 | 3 | 6 | 9 | 12 |
| Speed of sprinter (m/s) | 0 | 5 | 8 | 10 | 11 |

1. Train: the speed goes up by 3, 3, 3, 3. The same each second, so the acceleration is **constant** (3 m/s²).
2. Sprinter: the speed goes up by 5, 3, 2, 1. Less each second, so the acceleration is **changing** (getting smaller).

Real examples: a train pulling away smoothly is close to constant acceleration. A sprinter, or a car as it gets near its top speed, has a changing acceleration.

### Falling with air resistance: terminal velocity

> O Level students: Cambridge puts this in topic 1.5.2 (effects of forces) for O Level. It is explained here because it is about motion.

**Without air resistance**, a falling object speeds up steadily with acceleration g = 9.8 m/s². Its speed-time graph is a straight line.

**With air resistance**, things change as the object speeds up:

1. At the start the object is slow, so air resistance is small. It accelerates at about g.
2. As it gets faster, air resistance gets bigger. The acceleration gets smaller.
3. Eventually air resistance becomes as big as the weight. The forces balance, so there is no resultant force.
4. Now the acceleration is zero and the object falls at a steady top speed. This is its **terminal velocity**.

![A speed-time graph of a skydiver: speed rises along a curve to a first terminal velocity, drops sharply when the parachute opens, then levels at a lower terminal velocity](/images/physics/1-2-terminal.svg)

### Real-life example: a skydiver

1. The skydiver jumps. She speeds up, but less and less each second as air resistance grows.
2. She reaches a terminal velocity of about 55 m/s. Weight and air resistance balance.
3. She opens the parachute. Its big area makes air resistance much bigger than her weight, so she **decelerates**.
4. As she slows, air resistance falls until it balances her weight again.
5. She falls at a new, much lower terminal velocity of about 5 m/s, slow enough to land safely.

The same thing happens in liquids. A steel ball dropped into a tall tube of thick oil quickly reaches a slow terminal velocity, because the liquid's resistance is much bigger than air's.

## Common mistakes

- Leaving stops out of the total time when working out average speed.
- Finding average speed by averaging the speeds (such as (40 + 80) ÷ 2) instead of total distance ÷ total time.
- Reading a flat line on a speed-time graph as "stopped". It means constant speed.
- Taking the gradient of a speed-time graph to get distance. The gradient gives acceleration; the **area** gives distance.
- Mixing units: km with seconds, or minutes with m/s. Change everything to m and s first.
- Forgetting the minus sign for a deceleration: slowing from 12 m/s to 0 in 4 s is −3 m/s².

## Exam tips

- Always write the equation first, then the numbers, then the answer with its unit.
- When you describe a graph, use the exact words: "at rest", "constant speed", "accelerating", "decelerating".
- For an area question, draw lines on the graph to split it into shapes. Examiners give marks for the working.
- Speed is in m/s and acceleration is in m/s². Check you have not swapped them.
- For terminal velocity, mention both forces: "air resistance increases until it equals the weight, so the resultant force is zero and the acceleration is zero".`,
  "1.3": `## What you need to know

- What **mass** is and what **weight** is, and why they are different.
- How to use **g = W ÷ m**, where g is the gravitational field strength.
- That g is the same number as the acceleration of free fall, about 9.8 N/kg on Earth.
- How to compare masses and weights with a **balance**.
- Extended and O Level: weight as the effect of a **gravitational field** on a mass.
- O Level only: mass and **inertia**, and measuring weight with a force meter.

## Key words

| Word | Meaning |
|---|---|
| Mass | The amount of matter in an object. Measured in kilograms (kg) |
| Weight | The gravitational force on an object that has mass. Measured in newtons (N) |
| Newton (N) | The unit of force |
| Gravitational field strength (g) | The force on each kilogram of mass: g = W ÷ m |
| Balance | An instrument that compares or measures masses or weights |
| Gravitational field | A region where a mass feels a gravitational force |

## Mass

**Mass** is the amount of matter (stuff) in an object. It is measured in **kilograms (kg)**.

Your mass does not change if you go to the Moon. You are made of the same amount of matter wherever you are.

## Weight

**Weight** is the **gravitational force** acting on an object that has mass. It is a force, so it is measured in **newtons (N)**.

Your weight does change if you go to the Moon, because the Moon pulls on you less strongly than the Earth does.

| | Mass | Weight |
|---|---|---|
| What it is | Amount of matter | Gravitational force on the mass |
| Unit | kilogram (kg) | newton (N) |
| Changes on the Moon? | No | Yes, it is about one sixth |
| Measured with | A balance | A force meter (newton meter) |

> In everyday life people say "I weigh 60 kg". In physics that is your **mass**. Your weight is about 600 N.

## Gravitational field strength

The **gravitational field strength**, **g**, is the force of gravity on each kilogram.

> **g = W ÷ m**, so **W = m × g**

| Symbol | Means | Unit |
|---|---|---|
| W | weight | newtons (N) |
| m | mass | kilograms (kg) |
| g | gravitational field strength | newtons per kilogram (N/kg) |

On Earth, g is about **9.8 N/kg**. Some exam questions tell you to use 10 N/kg to make the numbers easier. Always use the value the question gives.

The gravitational field strength is the same number as the **acceleration of free fall** from topic 1.2. On Earth both are about 9.8: 9.8 N/kg and 9.8 m/s².

![A 60 kg astronaut weighs 588 N on Earth and about 96 N on the Moon, but her mass is 60 kg in both places](/images/physics/1-3-earth-moon.svg)

**Problem:** An astronaut has a mass of 60 kg. Find her weight on Earth (g = 9.8 N/kg) and on the Moon (g = 1.6 N/kg).

1. On Earth: W = m × g = 60 × 9.8 = 588 N.
2. On the Moon: W = 60 × 1.6 = 96 N.
3. Her mass is still 60 kg in both places.

**Answer:** 588 N on Earth, 96 N on the Moon

### Real-life example: a bag of rice

A bag of rice weighs 49 N on Earth.

**Problem:** What is its mass? (g = 9.8 N/kg)

1. m = W ÷ g.
2. m = 49 ÷ 9.8 = 5 kg.

**Answer:** 5 kg

## Comparing masses and weights with a balance

A **beam balance** (an equal-arm balance) compares two masses. Put the object in one pan and known masses in the other until the beam is level. Then the two masses are equal, and so are their weights.

An **electronic balance** (like a kitchen or lab scale) gives the mass directly.

![A beam balance with an object on one side and known masses on the other, a force meter holding a 2 kg bag and reading 19.6 N, and an electronic balance](/images/physics/1-3-balances.svg)

> A beam balance would give the same result on the Moon, because both pans are pulled less by the same amount. That is why it really compares **masses**.

## Extended and O Level: gravitational fields

> **Extended and O Level only.** IGCSE Core students can skip from here to Common mistakes.

A **gravitational field** is a region where a mass feels a gravitational force. The Earth, the Moon and the Sun all have gravitational fields around them.

**Weight is the effect of a gravitational field on a mass.** Put a mass in a field and the field pulls on it. That pull is its weight.

1. A stronger field (bigger g) gives a bigger weight for the same mass.
2. No field means no weight, but the mass is still there.
3. Far out in space, between the stars, an astronaut is almost weightless, but her mass is still 60 kg.

## O Level only: inertia and force meters

> **O Level only.** IGCSE students can skip from here to Common mistakes.

### Mass and inertia

Mass **resists changes in motion**. This is called **inertia**. The bigger the mass, the harder it is to start it moving, speed it up, slow it down or change its direction.

**Real-life example:** pushing an empty shopping trolley is easy. A full trolley needs a much bigger push to get going, and a much bigger pull to stop. It has more mass, so more inertia.

### Measuring weight with a force meter

A **force meter** (newton meter) has a spring inside. Hang an object on the hook. Its weight stretches the spring, and the scale shows the weight in newtons.

## Common mistakes

- Giving weight in kilograms. Weight is a force, so its unit is the newton (N).
- Saying your mass changes on the Moon. Only your weight changes.
- Dividing the wrong way round: m = W ÷ g, not g ÷ W.
- Using g = 10 N/kg when the question says 9.8 N/kg, or the other way round.

## Exam tips

- Learn the definitions word for word: mass is the amount of matter; weight is the gravitational force on a mass.
- Always write the unit with the answer: kg for mass, N for weight, N/kg for g.
- If a question asks why weight is different on another planet, say the gravitational field strength is different there.`,
  "1.4": `## What you need to know

- What **density** means and how to use **ρ = m ÷ V**.
- How to find the density of a **liquid**, a **regular solid** and an **irregular solid** that sinks.
- How to tell from densities whether an object will **float** or sink.
- IGCSE Extended only: whether one liquid will float on another.

## Key words

| Word | Meaning |
|---|---|
| Density | Mass per unit volume: how much mass is packed into each cm³ or m³ |
| ρ (rho) | The symbol for density |
| Regular solid | A solid with a simple shape you can measure, such as a cube or cuboid |
| Irregular solid | A solid with an odd shape, such as a stone or a key |
| Displacement | Finding volume from how far the water level rises |
| Immiscible | Liquids that do not mix, such as oil and water |

## What density is

Imagine a block of wood and a block of iron, both the same size. The iron is much heavier. It has more mass packed into the same space. We say iron is **denser**.

**Density** is the mass per unit volume.

> **density = mass ÷ volume**, or **ρ = m ÷ V**

| Symbol | Means | Unit |
|---|---|---|
| ρ | density | g/cm³ or kg/m³ |
| m | mass | g or kg |
| V | volume | cm³ or m³ |

> To change g/cm³ into kg/m³, **multiply by 1000**. Water is 1.0 g/cm³ = 1000 kg/m³.

| Material | Density (g/cm³) | Density (kg/m³) |
|---|---|---|
| Cork | 0.24 | 240 |
| Ice | 0.92 | 920 |
| Water | 1.00 | 1000 |
| Aluminium | 2.7 | 2700 |
| Iron | 7.9 | 7900 |
| Gold | 19.3 | 19 300 |

**Problem:** A metal block has a mass of 540 g and a volume of 200 cm³. What is its density, and which metal could it be?

1. ρ = m ÷ V.
2. ρ = 540 ÷ 200 = 2.7 g/cm³.
3. From the table, 2.7 g/cm³ is aluminium.

**Answer:** 2.7 g/cm³, so it is probably aluminium.

## Finding density: a regular solid

![Three ways to find density: measure a cuboid's sides with a ruler, weigh a measuring cylinder before and after adding a liquid, and use displacement for a stone](/images/physics/1-4-methods.svg)

1. Measure the mass on a balance.
2. Measure the length, width and height with a ruler.
3. Volume = length × width × height.
4. Density = mass ÷ volume.

**Problem:** A wooden block is 5.0 cm long, 4.0 cm wide and 2.0 cm high. Its mass is 28 g. Find its density.

1. Volume = 5.0 × 4.0 × 2.0 = 40 cm³.
2. ρ = 28 ÷ 40 = 0.70 g/cm³.

**Answer:** 0.70 g/cm³

## Finding density: a liquid

1. Put an empty measuring cylinder on a balance and record its mass.
2. Pour in some liquid and read the volume at the bottom of the meniscus.
3. Record the new mass.
4. Mass of liquid = new mass − mass of empty cylinder.
5. Density = mass of liquid ÷ volume.

### Real-life example: is this cooking oil?

An empty measuring cylinder has a mass of 120 g. With 50 cm³ of oil in it, the mass is 166 g.

**Problem:** Find the density of the oil.

1. Mass of oil = 166 − 120 = 46 g.
2. ρ = 46 ÷ 50 = 0.92 g/cm³.

**Answer:** 0.92 g/cm³. It is less than water's 1.0 g/cm³, which is why oil floats on water.

## Finding density: an irregular solid that sinks

You cannot measure a stone with a ruler. Use **displacement**, as in topic 1.1.

1. Measure the mass of the stone on a balance.
2. Half fill a measuring cylinder with water and read the level.
3. Lower the stone in gently on a thread so it is fully under water.
4. Read the new level. Volume of stone = new level − old level.
5. Density = mass ÷ volume.

**Problem:** A stone has a mass of 36 g. The water level rises from 30 cm³ to 42 cm³. Find its density.

1. Volume = 42 − 30 = 12 cm³.
2. ρ = 36 ÷ 12 = 3.0 g/cm³.

**Answer:** 3.0 g/cm³

## Will it float?

> IGCSE Core and Extended are examined on this. The O Level syllabus does not list it, but O Level students should still read it, because it helps you understand density.

Compare the density of the object with the density of the liquid.

| If the object's density is... | It will... |
|---|---|
| Less than the liquid's | Float |
| More than the liquid's | Sink |

**Real-life examples:**

- Ice (0.92 g/cm³) floats on water (1.00 g/cm³). That is why icebergs float, with most of the ice under the surface.
- A gold ring (19.3 g/cm³) sinks in water.
- Cork (0.24 g/cm³) floats very high in water.

**Problem:** A plastic toy has a mass of 30 g and a volume of 40 cm³. Will it float in water?

1. ρ = 30 ÷ 40 = 0.75 g/cm³.
2. Water is 1.00 g/cm³. The toy is less dense.

**Answer:** It floats.

## IGCSE Extended only: one liquid on another

> **IGCSE Extended only.** IGCSE Core and O Level students can skip from here to Common mistakes.

Liquids that do not mix (immiscible liquids) form layers. The **least dense liquid floats on top** and the densest sinks to the bottom.

![A tall jar with three layers: oil on top (0.92 g/cm³), water in the middle (1.00 g/cm³) and honey at the bottom (1.42 g/cm³)](/images/physics/1-4-layers.svg)

**Problem:** Oil (0.92 g/cm³), water (1.00 g/cm³) and honey (1.42 g/cm³) are poured into a jar. In what order do they settle from top to bottom?

1. Lowest density goes on top: oil, 0.92 g/cm³.
2. Then water, 1.00 g/cm³.
3. Highest density at the bottom: honey, 1.42 g/cm³.

**Answer:** Oil on top, water in the middle, honey at the bottom.

## Common mistakes

- Mixing units: a mass in kg with a volume in cm³. Use g with cm³, or kg with m³.
- Forgetting to subtract the mass of the empty measuring cylinder.
- Using the final water level as the volume of the stone, instead of the rise in level.
- Saying heavy things sink. It is density that matters: a huge ship floats, a small coin sinks.

## Exam tips

- Learn the three methods in order. Examiners often ask you to describe one in numbered steps.
- For displacement, mention that the object must be **fully covered** by the water.
- Give density with its unit, and check it is sensible: most solids are between 0.2 and 20 g/cm³.`,
  "1.5.1": `## What you need to know

- That forces can change the **size and shape** of an object, such as stretching a spring.
- How to plot and read a **load-extension graph**, and describe the experiment.
- How to find the **resultant** of forces acting along one straight line.
- That an object stays at rest, or keeps moving at a steady speed in a straight line, unless a **resultant force** acts on it.
- That a resultant force can change an object's **speed or direction**.
- What **friction**, **drag** and **air resistance** are.
- Extended and O Level: the **spring constant** k = F ÷ x, the **limit of proportionality**, **F = ma**, and **circular motion**.
- O Level only: types of force, **free-body diagrams**, **Newton's third law**, and **stopping distance**.

## Key words

| Word | Meaning |
|---|---|
| Force | A push or a pull. Measured in newtons (N) |
| Load | The force (usually a weight) hung on a spring |
| Extension | How much longer the spring gets: stretched length − original length |
| Resultant force | The single force that has the same effect as all the forces acting together |
| Balanced forces | Forces that cancel out, so the resultant force is zero |
| Friction | A force between two surfaces that slows motion and causes heating |
| Drag | Friction on an object moving through a liquid or a gas |
| Air resistance | Drag in air |

## Forces change shape

A force can change an object's **size and shape**. Squash a sponge, stretch an elastic band, bend a ruler: the force changes its shape.

A spring is the standard example in exams. Hang a weight on it and it gets longer.

### Experiment: stretching a spring

![A spring hanging from a clamp stand next to a vertical metre rule, with a pointer at the bottom and slotted masses hanging from it](/images/physics/1-5-1-spring.svg)

1. Hang the spring from a clamp stand with a metre rule beside it.
2. Read the position of the pointer at the bottom of the spring with no load. This is the original length.
3. Add a 1 N weight. Wait for the spring to stop moving, then read the pointer again.
4. Keep adding 1 N at a time and record each reading.
5. Work out each **extension**: reading − original reading.
6. Plot a graph of extension (up) against load (along).

> Read the pointer with your eye level with it, to avoid parallax error. Wear eye protection in case the spring snaps.

### Real results

| Load (N) | 0 | 1 | 2 | 3 | 4 | 5 | 6 |
|---|---|---|---|---|---|---|---|
| Length (cm) | 5.0 | 7.0 | 9.0 | 11.0 | 13.0 | 16.0 | 20.0 |
| Extension (cm) | 0 | 2.0 | 4.0 | 6.0 | 8.0 | 11.0 | 15.0 |

![A load-extension graph: a straight line through the origin up to 4 N, then curving upwards after the limit of proportionality](/images/physics/1-5-1-load-extension.svg)

From 0 N to 4 N, each extra newton adds 2.0 cm. The graph is a **straight line through the origin**. After 4 N the line starts to curve: the spring stretches more for each newton.

## Resultant force

When several forces act along the same line, add the ones in one direction and subtract the ones in the other. The answer is the **resultant force**.

**Problem:** In a tug of war, team A pulls left with 300 N and team B pulls right with 250 N. Find the resultant force.

1. The forces are opposite, so subtract: 300 − 250 = 50 N.
2. The bigger force is to the left, so the resultant is to the left.

**Answer:** 50 N to the left. Team A starts winning.

### Real-life example: a car on a road

![A car with a 2000 N driving force forwards and 1500 N of friction and air resistance backwards, giving a 500 N resultant forwards](/images/physics/1-5-1-car-forces.svg)

**Problem:** A car's engine gives a forward force of 2000 N. Friction and air resistance together push back with 1500 N. What is the resultant force?

1. Resultant = 2000 − 1500 = 500 N.
2. The bigger force is forwards.

**Answer:** 500 N forwards, so the car speeds up.

## What a resultant force does

An object **stays at rest**, or **keeps moving at a constant speed in a straight line**, unless a resultant force acts on it. (This is Newton's first law.)

| Resultant force | What happens |
|---|---|
| Zero (forces balanced) | At rest stays at rest. Moving keeps moving at the same speed in the same direction |
| Forwards (same way as motion) | Speeds up |
| Backwards (against motion) | Slows down |
| Sideways (at an angle to motion) | Changes direction |

So a resultant force changes an object's **velocity**: its speed, its direction, or both.

> A car cruising at a steady 30 m/s on a straight road still has its engine working. The driving force is balanced by friction and air resistance, so the resultant force is zero.

## Friction and drag

**Friction** is a force between two surfaces that **slows motion** (impedes it) and **produces heating**. Rub your hands together: friction makes them warm.

**Drag** is friction on something moving through a fluid:

| Moving through | Name of the friction | Example |
|---|---|---|
| A liquid | Drag | A swimmer or a submarine in water |
| A gas | Air resistance (drag) | A cyclist or a parachute in air |

Drag gets bigger as the object goes faster. Streamlined shapes (like a fish, a racing car or a cyclist crouching low) reduce drag.

Friction is not always bad. It lets tyres grip the road, shoes grip the floor and brakes stop a car.

## Extended and O Level: springs, F = ma and circular motion

> **Extended and O Level only.** IGCSE Core students can skip from here to Common mistakes.

### Spring constant

The **spring constant** k tells you how stiff a spring is. It is the force per unit extension.

> **k = F ÷ x**

| Symbol | Means | Unit |
|---|---|---|
| k | spring constant | newtons per metre (N/m) |
| F | force (load) | N |
| x | extension | m |

A big k means a stiff spring (hard to stretch). A small k means a soft, stretchy spring.

**Problem:** Use the spring results above. A 4.0 N load gives an extension of 8.0 cm. Find the spring constant.

1. Change the extension to metres: 8.0 cm = 0.080 m.
2. k = F ÷ x = 4.0 ÷ 0.080.
3. k = 50 N/m.

**Answer:** 50 N/m

### Limit of proportionality

Up to a certain load, extension is **proportional** to load: double the load and you double the extension. The graph is a straight line through the origin.

The **limit of proportionality** is the point where the graph stops being a straight line. In the results above it is at **4 N**. Beyond it, extension is no longer proportional to load.

### Resultant force, mass and acceleration: F = ma

The bigger the resultant force, the bigger the acceleration. The bigger the mass, the smaller the acceleration.

> **resultant force = mass × acceleration**, or **F = m × a**

| Symbol | Means | Unit |
|---|---|---|
| F | resultant force | N |
| m | mass | kg |
| a | acceleration | m/s² |

The force and the acceleration are always in the **same direction**.

**Problem:** A car of mass 1200 kg has a resultant force of 3000 N forwards. Find its acceleration.

1. a = F ÷ m.
2. a = 3000 ÷ 1200 = 2.5 m/s².

**Answer:** 2.5 m/s² forwards

**Problem:** A footballer kicks a 0.45 kg ball and gives it an acceleration of 40 m/s². What resultant force acts on it?

1. F = m × a = 0.45 × 40.
2. F = 18 N.

**Answer:** 18 N

### Circular motion

To keep something moving in a circle, a force must pull it **towards the centre of the circle**. This force is **at right angles to its motion**. It changes the object's direction all the time, but not its speed.

![A ball on a string moving in a circle, with its velocity along the circle and the force from the string pointing towards the centre](/images/physics/1-5-1-circular.svg)

| What changes | What happens |
|---|---|
| Bigger force (same mass and radius) | The speed gets bigger |
| Bigger force (same mass and speed) | The radius (size of the circle) gets smaller |
| Bigger mass (same speed and radius) | A bigger force is needed |

**Real-life examples:** the string pulling a ball swung round your head, friction from the road on a car's tyres on a roundabout, gravity pulling the Moon towards the Earth.

> If the string breaks, the ball flies off in a straight line in the direction it was moving at that moment. There is no longer a force pulling it round.

## O Level only: types of force, Newton's third law and stopping distance

> **O Level only.** IGCSE students can skip from here to Common mistakes.

### Types of force

| Force | What it is |
|---|---|
| Weight | The pull of gravity on a mass |
| Contact (normal) force | The push of a surface on an object resting on it |
| Friction | Resists sliding between surfaces |
| Drag and air resistance | Friction from a liquid or a gas |
| Tension | The pull in a stretched string, rope or cable |
| Thrust | The push from an engine or a rocket |
| Electrostatic force | Between electric charges |
| Magnetic force | Between magnets, or a magnet and iron |

### Free-body diagrams

A **free-body diagram** shows **one object** and **all the forces acting on it**, as arrows starting from the object. The length of each arrow shows the size of the force.

![Free-body diagrams: a book on a table with weight down and the contact force up, and a skydiver at terminal velocity with weight down and equal air resistance up](/images/physics/1-5-1-free-body.svg)

1. A book resting on a table: weight down, contact force up. They are equal, so the book stays at rest.
2. A skydiver at terminal velocity: weight down, air resistance up. They are equal, so she falls at a steady speed.

### Newton's third law

When object A pushes or pulls on object B, **B pushes or pulls on A with a force of the same size in the opposite direction**.

The two forces in a third-law pair:

1. Are the **same size**.
2. Act in **opposite directions**.
3. Are the **same type** of force (both gravitational, or both contact, and so on).
4. Act on **different objects**.

**Real-life examples:**

- You push on a wall with 50 N. The wall pushes back on you with 50 N.
- A swimmer pushes water backwards. The water pushes the swimmer forwards.
- The Earth pulls you down with your weight. You pull the Earth up with a force of the same size.

> A book on a table has its weight and the contact force acting on it. These are **not** a third-law pair: they act on the same object and are different types of force.

### Motion with a driving force and drag

A car or a falling object with a constant driving force (or weight) speeds up at first. As it speeds up, drag gets bigger, so the resultant force gets smaller. When drag equals the driving force, the resultant force is zero and it moves at a steady top speed. For a falling object this is the **terminal velocity** (see topic 1.2).

### Stopping distance

When a driver sees danger, the car travels some distance before it stops.

> **stopping distance = thinking distance + braking distance**

| Distance | What it is | Made bigger by |
|---|---|---|
| Thinking distance | Distance travelled during the driver's reaction time, before the brakes come on | Higher speed, tiredness, alcohol, drugs, distractions |
| Braking distance | Distance travelled after the brakes come on, until the car stops | Higher speed, heavier load, worn tyres or brakes, wet or icy road |

![A bar showing a stopping distance of 44 m at 20 m/s, split into 14 m of thinking distance and 30 m of braking distance](/images/physics/1-5-1-stopping.svg)

**Problem:** A car travels at 20 m/s. The driver's reaction time is 0.7 s and the braking distance is 30 m. Find the stopping distance.

1. Thinking distance = speed × reaction time = 20 × 0.7 = 14 m.
2. Stopping distance = 14 + 30 = 44 m.

**Answer:** 44 m

## Common mistakes

- Plotting length instead of extension on a load-extension graph. Extension = stretched length − original length.
- Saying a moving object must have a resultant force on it. At a steady speed in a straight line, the resultant force is zero.
- Forgetting to change cm into m before using k = F ÷ x.
- Using the total force instead of the **resultant** force in F = ma.
- Saying the force in circular motion pushes outwards. It pulls inwards, towards the centre.

## Exam tips

- For the spring experiment, mention reading the pointer at eye level and waiting for the spring to stop moving.
- When describing a load-extension graph, use the words "straight line through the origin" and "limit of proportionality".
- Always give the direction of a resultant force, not just its size.
- For F = ma questions, find the resultant force first, then use it.`,
  "1.5.2": `## What you need to know

- What the **moment** of a force is, with everyday examples.
- How to use **moment = force × perpendicular distance from the pivot**.
- How to use the **principle of moments** with one force on each side of a pivot, such as balancing a see-saw.
- That an object is in **equilibrium** when there is no resultant force and no resultant moment.
- Extended and O Level: the principle of moments with **several forces** on each side, and an **experiment** to show it.

## Key words

| Word | Meaning |
|---|---|
| Moment | The turning effect of a force |
| Pivot | The point something turns around (also called the fulcrum) |
| Perpendicular distance | The shortest distance from the pivot to the line of the force, at right angles to it |
| Clockwise | Turning the same way as clock hands |
| Anticlockwise | Turning the opposite way |
| Equilibrium | Balanced: no resultant force and no resultant moment |

## What a moment is

A force can make something **turn**. The turning effect is called the **moment** of the force.

Everyday examples:

- Opening a door: you push the handle and the door turns about its hinges.
- Using a spanner to undo a nut.
- A see-saw tipping up and down.
- Pulling a wheelbarrow handle up.

> **moment = force × perpendicular distance from the pivot**

| Quantity | Unit |
|---|---|
| Force | newtons (N) |
| Perpendicular distance | metres (m) |
| Moment | newton metres (N m) |

A bigger force, or the same force further from the pivot, gives a bigger moment. That is why a door handle is far from the hinges, and why a long spanner undoes a tight nut more easily.

![A spanner turning a nut: a 20 N force at 0.25 m from the nut gives a moment of 5 N m](/images/physics/1-5-2-spanner.svg)

**Problem:** You push on the end of a spanner with a force of 20 N, 0.25 m from the centre of the nut. Find the moment.

1. Moment = force × distance.
2. Moment = 20 × 0.25 = 5 N m.

**Answer:** 5 N m

> The distance must be **perpendicular** (at right angles) to the force. Pushing at an angle gives a smaller moment, and pushing straight towards the pivot gives no turning effect at all.

## The principle of moments

When something is balanced and not turning:

> **total clockwise moment = total anticlockwise moment** about the pivot

### Real-life example: a see-saw

![A see-saw: a child of weight 300 N sits 2.0 m to the left of the pivot, and a child of weight 400 N sits 1.5 m to the right](/images/physics/1-5-2-seesaw.svg)

**Problem:** A child of weight 300 N sits 2.0 m from the pivot. Where must a child of weight 400 N sit on the other side to balance the see-saw?

1. Anticlockwise moment = 300 × 2.0 = 600 N m.
2. For balance, clockwise moment = 600 N m.
3. 400 × d = 600, so d = 600 ÷ 400 = 1.5 m.

**Answer:** 1.5 m from the pivot. The heavier child sits closer to the pivot.

## Equilibrium

An object is in **equilibrium** when:

1. There is **no resultant force** (the forces balance), so it does not start moving.
2. There is **no resultant moment** (the moments balance), so it does not start turning.

A balanced see-saw is in equilibrium. The children's weights pull down, and the pivot pushes up with a force equal to their total weight: 300 + 400 = 700 N (ignoring the weight of the see-saw itself).

## Extended and O Level: several forces, and the experiment

> **Extended and O Level only.** IGCSE Core students can skip from here to Common mistakes.

### More than one force on each side

Add up all the clockwise moments, and add up all the anticlockwise moments. For balance they are equal.

**Problem:** A plank is balanced on a pivot. On the left, 200 N acts at 1.5 m and 100 N acts at 0.5 m. On the right, one force of 250 N acts. How far from the pivot is it?

1. Total anticlockwise moment = (200 × 1.5) + (100 × 0.5) = 300 + 50 = 350 N m.
2. Clockwise moment = 250 × d.
3. 250 × d = 350, so d = 350 ÷ 250 = 1.4 m.

**Answer:** 1.4 m

### Experiment: checking the principle of moments

![A metre rule balanced on a pivot at its 50 cm mark, with masses hanging on loops of thread on both sides](/images/physics/1-5-2-experiment.svg)

1. Balance a metre rule on a pivot at its centre (50 cm mark), so its own weight has no moment.
2. Hang a mass on one side using a loop of thread. Hang another on the other side.
3. Slide the masses until the rule balances level.
4. Record each weight and its distance from the pivot.
5. Work out the clockwise and anticlockwise moments.
6. Repeat with different masses and positions, including two masses on one side.

**Result:** every time the rule balances, the total clockwise moment equals the total anticlockwise moment. Small differences come from reading the distances and from friction at the pivot.

## Common mistakes

- Measuring the distance from the end of the beam instead of from the pivot.
- Using a distance that is not perpendicular to the force.
- Giving the unit of moment as N or N/m. It is **N m**.
- Forgetting to add all the moments on one side before comparing.

## Exam tips

- Write "clockwise moment = anticlockwise moment" as your first line. It often earns a mark by itself.
- Label which forces are clockwise and which are anticlockwise before calculating.
- In the experiment, mention balancing the rule at its centre first, so its own weight does not affect the result.`,
  "1.5.3": `## What you need to know

- What the **centre of gravity** of an object is.
- How to find the centre of gravity of a flat, odd-shaped card (a plane lamina) with a **plumb line**.
- How the position of the centre of gravity affects **stability**: why some things topple over easily and others do not.

## Key words

| Word | Meaning |
|---|---|
| Centre of gravity | The point where the whole weight of an object seems to act |
| Plane lamina | A flat, thin sheet, such as a piece of card |
| Plumb line | A thread with a small weight on the end. It always hangs straight down |
| Stable | Hard to topple. It falls back if tilted a little |
| Unstable | Easy to topple |
| Base | The part of an object touching the ground |

## What the centre of gravity is

Every bit of an object is pulled down by gravity. We can pretend all those pulls act at **one point**. This point is the **centre of gravity**: the point through which the whole weight of the object seems to act.

| Object | Where the centre of gravity is |
|---|---|
| Ruler or uniform rod | In the middle |
| Square or rectangle of card | Where the diagonals cross |
| Circular disc | At the centre |
| Ring or hollow ball | At the centre, which is empty space |

> You can balance a ruler on one finger only when your finger is under its centre of gravity.

## Experiment: finding the centre of gravity of a card

![An odd-shaped card hanging from a pin, with a plumb line hanging from the same pin and a line drawn along it. A second line from another hole crosses the first at the centre of gravity](/images/physics/1-5-3-plumb-line.svg)

1. Make three small holes near the edge of the card, well apart.
2. Push a pin through one hole and hold the pin in a clamp so the card can **swing freely**.
3. Hang a plumb line from the same pin.
4. When the card and the plumb line stop moving, draw a pencil line on the card along the plumb line.
5. Repeat from the second hole.
6. The centre of gravity is where the two lines **cross**.
7. Repeat from the third hole to check. The third line should pass through the same point.

> Why it works: a hanging object comes to rest with its centre of gravity directly below the pivot. So the centre of gravity is somewhere on each line.

## Stability

An object topples over when its weight acts **outside its base**. Look at a box being tilted:

![Three tilted boxes: in the first the weight line falls inside the base so the box falls back; in the second it is exactly over the edge; in the third it falls outside the base and the box topples](/images/physics/1-5-3-stability.svg)

1. Tilted a little: the line of the weight is still inside the base. The weight's moment turns the box **back** onto its base.
2. Tilted until the centre of gravity is right above the edge: the box is just balanced.
3. Tilted further: the line of the weight is outside the base. The weight's moment turns the box **over**. It topples.

An object is **more stable** when it has:

- A **low centre of gravity**.
- A **wide base**.

### Real-life examples

| Object | How it is made stable |
|---|---|
| Racing car | Very low body and wide wheelbase |
| Bunsen burner | Heavy, wide base |
| Double-decker bus | Heavy parts (engine, fuel tank) placed low down. Few people are allowed to stand upstairs |
| Table lamp | Heavy base |
| Lorry | Loads go on the bottom, not piled high |

> A tall, thin vase with a narrow base topples easily. The same vase with sand in the bottom is much more stable, because its centre of gravity is lower.

## Common mistakes

- Saying the centre of gravity must be inside the material. For a ring it is in the empty middle.
- Forgetting that the card must be able to swing freely on the pin.
- Saying only a wide base matters. A low centre of gravity matters just as much.

## Exam tips

- Learn the definition: "the point through which the weight of an object appears to act".
- In the plumb line experiment, always say "where the lines cross" and "repeat with a third hole to check".
- For stability questions, use the words "line of action of the weight", "outside the base" and "moment".`,
  "1.6": `## What you need to know

- What **momentum** is and how to use **p = mv**.
- What **impulse** is: **FΔt = Δ(mv)**.
- How to use **conservation of momentum** for collisions and explosions in a straight line.
- That the resultant force equals the **change in momentum per unit time**: **F = Δp ÷ Δt**.

## Key words

| Word | Meaning |
|---|---|
| Momentum | Mass × velocity. How hard something is to stop |
| Impulse | Force × the time it acts. It equals the change in momentum |
| Conservation of momentum | In a collision or explosion, the total momentum before equals the total momentum after |
| Collision | Objects hitting each other |
| Recoil | Moving backwards when something is pushed or fired forwards, like a gun kicking back |

## Momentum

> **Extended and O Level only.** This whole topic is for IGCSE Extended and O Level. IGCSE Core students do not need it.

A lorry and a bicycle both moving at 10 m/s: which is harder to stop? The lorry, because it has much more mass. A bullet is tiny, but it is hard to stop because it is so fast. **Momentum** combines mass and velocity.

> **momentum = mass × velocity**, or **p = m × v**

| Symbol | Means | Unit |
|---|---|---|
| p | momentum | kilogram metres per second (kg m/s) |
| m | mass | kg |
| v | velocity | m/s |

Momentum is a **vector**: it has a direction, the same as the velocity. Choose one direction as positive (say, to the right). Then momentum to the left is negative.

**Problem:** A car of mass 1200 kg moves at 15 m/s. Find its momentum.

1. p = m × v = 1200 × 15.
2. p = 18 000 kg m/s.

**Answer:** 18 000 kg m/s in the direction the car is moving

## Conservation of momentum

When objects collide or push apart, and no outside force acts:

> **total momentum before = total momentum after**

### Real-life example: two trolleys stick together

![Before: a 2 kg trolley moving right at 3 m/s towards a 1 kg trolley at rest. After: the two trolleys stuck together moving right at 2 m/s](/images/physics/1-6-collision.svg)

**Problem:** A 2 kg trolley moving at 3 m/s hits a 1 kg trolley at rest. They stick together. How fast do they move after the collision?

1. Momentum before = (2 × 3) + (1 × 0) = 6 kg m/s.
2. Momentum after = 6 kg m/s (it is conserved).
3. Mass after = 2 + 1 = 3 kg.
4. v = p ÷ m = 6 ÷ 3 = 2 m/s.

**Answer:** 2 m/s, in the same direction the first trolley was moving

### Objects moving towards each other

**Problem:** A 3 kg trolley moves right at 4 m/s. A 2 kg trolley moves left at 3 m/s. They collide and stick together. Find their velocity after.

1. Take right as positive. Momentum of the first = 3 × 4 = +12 kg m/s.
2. Momentum of the second = 2 × (−3) = −6 kg m/s.
3. Total momentum = 12 − 6 = +6 kg m/s.
4. v = 6 ÷ (3 + 2) = 1.2 m/s. It is positive, so to the right.

**Answer:** 1.2 m/s to the right

### Explosions and recoil

Before a gun is fired, the gun and the bullet are at rest. Total momentum = 0. After firing, the total must still be 0. So if the bullet goes forwards, the gun must move backwards: this is **recoil**.

**Problem:** A 4 kg rifle fires a 0.010 kg bullet at 400 m/s. Find the recoil velocity of the rifle.

1. Momentum before = 0.
2. Momentum of bullet = 0.010 × 400 = 4 kg m/s forwards.
3. The rifle must have 4 kg m/s backwards, so the total is 0.
4. v = 4 ÷ 4 = 1 m/s.

**Answer:** 1 m/s backwards

The same idea explains how rockets work. Hot gas is pushed out backwards fast, so the rocket moves forwards.

## Impulse

A force acting for a time changes an object's momentum. The **impulse** is the force × the time it acts, and it equals the change in momentum.

> **impulse = F × Δt = Δ(mv)**

| Symbol | Means | Unit |
|---|---|---|
| F | force | N |
| Δt | time the force acts | s |
| Δ(mv) | change in momentum | kg m/s |

The unit of impulse is the **newton second (N s)**. It is the same as kg m/s.

**Problem:** A tennis racket hits a 0.06 kg ball, which was not moving, so it leaves at 50 m/s. The racket touches the ball for 0.005 s. Find the impulse and the average force.

1. Change in momentum = 0.06 × 50 − 0 = 3 kg m/s, so the impulse = 3 N s.
2. F = impulse ÷ time = 3 ÷ 0.005 = 600 N.

**Answer:** 3 N s, and an average force of 600 N

## Force and rate of change of momentum

Rearranging the impulse equation gives:

> **resultant force = change in momentum ÷ time**, or **F = Δp ÷ Δt**

For the same change in momentum, a **longer time** means a **smaller force**. This is how many safety features work.

### Real-life example: airbags and crumple zones

A 70 kg driver moving at 15 m/s is brought to a stop in a crash.

| Stopped by | Time to stop | Change in momentum | Force on the driver |
|---|---|---|---|
| Hitting the steering wheel | 0.02 s | 70 × 15 = 1050 kg m/s | 1050 ÷ 0.02 = 52 500 N |
| An airbag | 0.1 s | 1050 kg m/s | 1050 ÷ 0.1 = 10 500 N |

1. The change in momentum is the same both times: the driver goes from 15 m/s to 0.
2. The airbag makes the stop take 5 times longer.
3. So the force is 5 times smaller, and the driver is far less likely to be badly hurt.

Other examples of the same idea:

- **Crumple zones** at the front of a car squash slowly in a crash.
- **Seat belts** stretch a little.
- **Bending your knees** when you land from a jump.
- **Moving your hands back** when you catch a hard ball or an egg.
- **Crash mats** and soft playground surfaces.

## Common mistakes

- Forgetting that momentum has direction. In a head-on collision, one momentum must be negative.
- Using the mass of only one object after they stick together. Add the masses.
- Giving the unit of momentum as kg/m/s or N. It is **kg m/s** (or N s).
- Saying an airbag reduces the change in momentum. It does not: it increases the **time**, so the **force** is smaller.

## Exam tips

- Write "total momentum before = total momentum after" as your first line.
- Draw a quick before-and-after sketch with arrows and choose which direction is positive.
- For safety questions, use this chain: longer time, same change in momentum, so smaller force (F = Δp ÷ Δt).`,
  "1.7.1": `## What you need to know

- The **energy stores**: kinetic, gravitational potential, chemical, elastic (strain), nuclear, electrostatic and internal (thermal).
- The four ways energy is **transferred** between stores.
- That energy is **conserved**: it is never made or destroyed, only moved between stores.
- How to draw simple energy **flow diagrams**.
- Extended and O Level: **Eₖ = ½mv²** and **ΔEₚ = mgΔh**, and multi-stage energy problems with **Sankey diagrams**.

## Key words

| Word | Meaning |
|---|---|
| Energy store | Where energy is kept, such as a moving object (kinetic) or food (chemical) |
| Energy transfer | Energy moving from one store to another |
| Joule (J) | The unit of energy |
| Conservation of energy | Energy cannot be created or destroyed, only transferred |
| Useful energy | Energy that goes where we want it |
| Wasted energy | Energy that goes where we do not want it, usually heating the surroundings |
| Sankey diagram | A diagram with arrows whose widths show how much energy goes where |

## Energy stores

Energy is measured in **joules (J)**. 1 kilojoule (kJ) = 1000 J.

| Store | Energy is stored when... | Example |
|---|---|---|
| Kinetic | Something is moving | A moving car, a flying ball |
| Gravitational potential | Something is raised up | A book on a high shelf, water behind a dam |
| Chemical | Chemicals can react and release it | Food, fuel, batteries |
| Elastic (strain) | Something is stretched or squashed | A stretched bow, a compressed spring |
| Nuclear | It is held in the nucleus of an atom | Uranium in a nuclear power station |
| Electrostatic | Charges attract or repel | Charges on a thundercloud |
| Internal (thermal) | Something is hot: its particles move faster | A cup of hot tea |

## Energy transfers

Energy moves from one store to another in four ways:

| Way of transferring | Example |
|---|---|
| Mechanical work done by a force | Your legs pushing pedals; a crane lifting a load |
| Electrical work done by a current | A battery making a current flow through a motor |
| Heating | A hot plate warming a pan of water |
| Waves: electromagnetic, sound and others | The Sun's light reaching the Earth; sound from a speaker |

## Conservation of energy

> Energy cannot be **created** or **destroyed**. It can only be **transferred** from one store to another.

So the total energy before = the total energy after. Some of it usually ends up somewhere we did not want, often as internal (thermal) energy of the surroundings. We call that **wasted** energy. It has not disappeared; it is just spread out and hard to use.

### Energy flow diagrams

A flow diagram shows the stores and the transfers, step by step.

![A flow diagram for a ball thrown upwards: chemical store in the arm muscles, by mechanical work, to the kinetic store of the ball, then to the gravitational potential store as it rises, with a little wasted by heating the air](/images/physics/1-7-1-flow.svg)

### Real-life examples

1. **Torch:** chemical store (battery), by electrical work, to the bulb. Light carries energy to the surroundings by waves. The bulb also heats up (wasted energy).
2. **Car braking:** kinetic store of the car, by mechanical work (friction), to the internal store of the brakes, which get hot.
3. **Bungee jump:** gravitational potential store as she falls, to kinetic, then to the elastic store of the rope as it stretches.

## Extended and O Level: calculating energy

> **Extended and O Level only.** IGCSE Core students can skip from here to Common mistakes.

### Kinetic energy

> **Eₖ = ½ × m × v²**

| Symbol | Means | Unit |
|---|---|---|
| Eₖ | kinetic energy | J |
| m | mass | kg |
| v | speed | m/s |

**Problem:** A car of mass 1000 kg moves at 20 m/s. Find its kinetic energy.

1. Eₖ = ½ × 1000 × 20².
2. 20² = 400, so Eₖ = ½ × 1000 × 400 = 200 000 J.

**Answer:** 200 000 J (200 kJ)

> Speed is squared. Double the speed and the kinetic energy becomes **four times** bigger. That is why crashes at high speed are so much more dangerous.

### Gravitational potential energy

> **ΔEₚ = m × g × Δh**

| Symbol | Means | Unit |
|---|---|---|
| ΔEₚ | change in gravitational potential energy | J |
| m | mass | kg |
| g | gravitational field strength | N/kg (9.8 on Earth) |
| Δh | change in height | m |

**Problem:** A 50 kg student climbs stairs 3.0 m high. How much gravitational potential energy does she gain? (g = 9.8 N/kg)

1. ΔEₚ = m × g × Δh = 50 × 9.8 × 3.0.
2. ΔEₚ = 1470 J.

**Answer:** 1470 J

### Real-life example: a roller coaster

A roller coaster car of mass 500 kg is at rest at the top of a 20 m drop. Ignore friction and air resistance.

**Problem:** How fast is it moving at the bottom? (g = 9.8 N/kg)

1. Energy lost from the gravitational store: ΔEₚ = 500 × 9.8 × 20 = 98 000 J.
2. With no energy wasted, all of it goes to the kinetic store: Eₖ = 98 000 J.
3. ½ × 500 × v² = 98 000, so 250 × v² = 98 000.
4. v² = 98 000 ÷ 250 = 392.
5. v = √392 = 19.8 m/s (to 3 s.f.).

**Answer:** 19.8 m/s. A real car would be a bit slower, because friction and air resistance waste some energy.

### Sankey diagrams

A **Sankey diagram** shows where the energy goes. The **width** of each arrow shows **how much** energy it carries. The useful energy usually goes straight on, and wasted energy bends away.

![A Sankey diagram for a filament lamp: 100 J of electrical energy in, 10 J out as light, and 90 J bending away as wasted heating of the surroundings](/images/physics/1-7-1-sankey.svg)

1. Energy in = 100 J.
2. Useful energy out (light) = 10 J.
3. Wasted energy (heating) = 100 − 10 = 90 J.
4. The arrows out add up to the arrow in: 10 + 90 = 100 J. Energy is conserved.

> IGCSE Extended names Sankey diagrams in the syllabus. O Level does not, but they are a quick way to see the efficiency of a device (topic 1.7.3).

## Common mistakes

- Saying energy is "used up" or "lost". It is transferred, often to the surroundings as wasted thermal energy.
- Forgetting to square the speed in Eₖ = ½mv², or squaring the ½ as well.
- Using height in cm instead of m in ΔEₚ = mgΔh.
- Drawing Sankey arrows where the outputs do not add up to the input.

## Exam tips

- Learn the seven stores and the four ways of transferring energy. They come up as one-mark questions.
- In flow diagrams, name both the store and how it is transferred, for example "chemical store, by electrical work, to ...".
- In "how fast at the bottom" questions, write "loss in gravitational potential energy = gain in kinetic energy" as your first line.`,
  "1.7.2": `## What you need to know

- That **work done** is the same as the **energy transferred**.
- How to use **W = F × d = ΔE** for mechanical work.
- That electrical work also transfers energy.

## Key words

| Word | Meaning |
|---|---|
| Work done | Energy transferred when a force moves something, or when a current flows |
| Mechanical work | Work done by a force moving an object |
| Electrical work | Work done by an electric current |
| Joule (J) | The unit of work and of energy. 1 J = 1 N m |

## Work is energy transferred

In physics, **work** has a special meaning. Work is done when a **force moves an object** in the direction of the force. Doing work transfers energy.

> **work done = energy transferred**

If you push a wall and it does not move, you do **no work** on the wall in the physics sense, however tired you get. Nothing moved.

## Calculating mechanical work

> **W = F × d = ΔE**

| Symbol | Means | Unit |
|---|---|---|
| W | work done | joules (J) |
| F | force | newtons (N) |
| d | distance moved in the direction of the force | metres (m) |
| ΔE | energy transferred | J |

![A person pushing a box with a force of 50 N, moving it 4 m across the floor](/images/physics/1-7-2-push.svg)

**Problem:** You push a box across the floor with a force of 50 N for 4.0 m. How much work do you do?

1. W = F × d = 50 × 4.0.
2. W = 200 J.

**Answer:** 200 J. So 200 J of energy is transferred, mostly heating the floor and the box through friction.

### Real-life example: lifting a school bag

Your school bag weighs 20 N. You lift it from the floor onto a table 0.8 m high.

**Problem:** How much work do you do on the bag?

1. To lift it at a steady speed, you need a force equal to its weight: 20 N upwards.
2. W = F × d = 20 × 0.8 = 16 J.

**Answer:** 16 J. This energy goes into the bag's gravitational potential store.

### Finding a force from the work done

**Problem:** A crane does 60 000 J of work lifting a load 15 m. What force does it apply?

1. W = F × d, so F = W ÷ d.
2. F = 60 000 ÷ 15 = 4000 N.

**Answer:** 4000 N

## Electrical work

When a current flows through a component, the current does **electrical work**. For example, a current in a kettle's heating element transfers energy from the electrical supply to the internal (thermal) store of the water. The amount of electrical work done is the amount of energy transferred.

## Common mistakes

- Using a distance that is not in the direction of the force. Carrying a bag along a flat corridor does no work against gravity, because the bag does not move upwards.
- Forgetting the unit: work is in **joules (J)**.
- Mixing up W (work) and W (weight). Read the question carefully.

## Exam tips

- Learn the sentence "work done = energy transferred". It often earns a mark.
- If a question gives a mass, find the weight first (W = mg) before working out the work done to lift it.`,
  "1.7.3": `## What you need to know

- How we get useful energy or electricity from **fossil fuels**, **biofuels**, **water** (waves, tides, hydroelectric dams), **geothermal** heat, **nuclear fuel**, **solar cells**, **solar panels** and **wind**.
- How **boilers**, **turbines** and **generators** work together in a power station.
- Which resources are **renewable** and which are **non-renewable**.
- The advantages and disadvantages of each: renewability, availability, reliability, scale and effect on the environment.
- What **efficiency** means.
- Extended and O Level: how to **calculate efficiency**.
- Extended only: why the **Sun** is the source of most of our energy, and **nuclear fusion**.

## Key words

| Word | Meaning |
|---|---|
| Energy resource | Something we get useful energy from, such as coal or wind |
| Renewable | Will not run out. It is replaced naturally, such as wind or sunlight |
| Non-renewable | Will run out one day, such as coal, oil, gas and uranium |
| Fossil fuel | Coal, oil or natural gas, formed from plants and animals over millions of years |
| Biofuel | Fuel made from plants or animal waste, such as wood or biogas |
| Turbine | A wheel with blades that is spun round by steam, water or wind |
| Generator | A machine that turns kinetic energy into electrical energy |
| Efficiency | How much of the energy put in comes out as useful energy |

## How a power station makes electricity

Many power stations work the same way:

![Block diagram of a power station: fuel burns in a boiler, steam spins a turbine, the turbine turns a generator, and electricity goes out to the grid](/images/physics/1-7-3-power-station.svg)

1. **Boiler:** fuel is burned (or a nuclear reactor heats water). The water boils and makes high-pressure steam.
2. **Turbine:** the steam rushes past the blades and spins the turbine.
3. **Generator:** the turbine turns the generator, which produces electricity.
4. **Cooling:** the steam is cooled back to water and used again.

Wind, waves, tides and hydroelectric dams skip the boiler: moving air or water spins the turbine directly.

## The energy resources

| Resource | How it gives us energy |
|---|---|
| Fossil fuels (coal, oil, gas) | Burned in a boiler. Chemical energy heats water to make steam, which drives turbines |
| Biofuels (wood, biogas, plant oils) | Burned like fossil fuels. Chemical energy from plants |
| Hydroelectric | Water held behind a dam flows down through turbines. Gravitational potential energy to kinetic to electrical |
| Tides | The sea rises and falls twice a day. Water flows through turbines in a barrage across a river mouth |
| Waves | Waves move floating machines up and down, which drive generators |
| Geothermal | Hot rocks underground heat water into steam, which drives turbines |
| Nuclear fuel (uranium) | Nuclear fission in a reactor releases energy that heats water into steam |
| Solar cells | Turn light from the Sun directly into electricity |
| Solar panels | Absorb infrared and other radiation from the Sun to heat water, for example on house roofs |
| Wind | Moving air turns the blades of a wind turbine, which drives a generator |

## Renewable or non-renewable?

| Renewable | Non-renewable |
|---|---|
| Biofuels, hydroelectric, tides, waves, geothermal, solar, wind | Coal, oil, natural gas, nuclear fuel (uranium) |

## Advantages and disadvantages

| Resource | Advantages | Disadvantages |
|---|---|---|
| Fossil fuels | Reliable. Large amounts of power whenever needed | Non-renewable. Carbon dioxide adds to climate change. Some cause acid rain |
| Biofuels | Renewable. Plants take in carbon dioxide as they grow | Need lots of land that could grow food. Still give out carbon dioxide when burned |
| Hydroelectric | Renewable. No pollution while running. Can start up quickly | Dams flood valleys and destroy habitats. Only possible in hilly, wet areas |
| Tides | Renewable. Tides are predictable | Only at a few suitable places. Barrages affect wildlife. Expensive to build |
| Waves | Renewable. No fuel cost | Unreliable (depends on the weather). Small scale. Can be damaged in storms |
| Geothermal | Renewable. Reliable, runs all the time | Only in a few places (such as Iceland). Can release some harmful gases |
| Nuclear | Huge power from little fuel. No carbon dioxide while running | Non-renewable. Radioactive waste stays dangerous for thousands of years. Risk of accidents. Costly to build and close down |
| Solar cells | Renewable. No pollution while running. Good in sunny places like Saudi Arabia | No power at night, less on cloudy days. Large areas needed for a lot of power |
| Solar panels (water heating) | Renewable. Cheap hot water | Only heats water. Less useful in winter |
| Wind | Renewable. No pollution while running | Unreliable: no power when the wind does not blow. Noisy. Some people think they spoil the view |

> When comparing resources, think about five things: **renewability**, **availability**, **reliability**, **scale** (how much power) and **environmental impact**.

## Efficiency

No machine turns all the energy put into it into useful energy. Some is always wasted, usually as heating of the surroundings.

**Efficiency** tells us what fraction of the energy put in comes out as useful energy. A more efficient device wastes less energy.

| Device | Typical efficiency |
|---|---|
| Electric motor | About 80% |
| LED lamp | About 40% |
| Car petrol engine | About 25% |
| Old filament lamp | About 5% |

## Extended and O Level: calculating efficiency

> **Extended and O Level only.** IGCSE Core students can skip from here to Common mistakes.

> **efficiency = (useful energy output ÷ total energy input) × 100%**

> **efficiency = (useful power output ÷ total power input) × 100%**

Efficiency has no unit. It is a percentage, and it can never be more than 100%.

**Problem:** An electric motor is given 500 J of electrical energy. It does 400 J of useful work lifting a load. Find its efficiency.

1. Efficiency = (400 ÷ 500) × 100%.
2. Efficiency = 0.8 × 100% = 80%.

**Answer:** 80%. The other 100 J is wasted, mostly heating the motor and the air.

**Problem:** A power station takes in 1000 MW of power from burning gas and gives out 350 MW of electrical power. Find its efficiency.

1. Efficiency = (350 ÷ 1000) × 100%.
2. Efficiency = 35%.

**Answer:** 35%

**Problem:** A lamp is 25% efficient. It gives out 15 J of light each second. How much electrical energy does it take in each second?

1. 25% = 0.25, so useful output = 0.25 × input.
2. Input = 15 ÷ 0.25 = 60 J.

**Answer:** 60 J each second

## Extended only: the Sun and nuclear fusion

> **Extended only.** IGCSE Core and O Level students can skip from here to Common mistakes.

**Radiation from the Sun** is the main source of energy for almost all our energy resources:

1. Solar cells and solar panels use sunlight directly.
2. Wind is caused by the Sun heating the air unevenly.
3. Waves are made by the wind.
4. Hydroelectric power relies on rain, and the Sun's heat evaporates water to make rain.
5. Plants grow using sunlight, so biofuels store the Sun's energy.
6. Fossil fuels formed from plants and animals that lived millions of years ago.

The **three exceptions** are:

| Resource | Where its energy really comes from |
|---|---|
| Geothermal | Heat inside the Earth |
| Nuclear fission | Uranium in the Earth's rocks |
| Tides | Mostly the Moon's gravity |

The Sun releases energy by **nuclear fusion**: small nuclei (hydrogen) join together to make bigger ones (helium), releasing huge amounts of energy.

Scientists are **researching fusion** to generate electricity on a large scale on Earth. It would use fuel found in seawater and make very little long-lasting radioactive waste. But it is very hard: the fuel must be heated to over 100 million °C and held in place by strong magnetic fields. No fusion power station supplies electricity to homes yet.

## Common mistakes

- Saying nuclear power is renewable. Uranium will run out.
- Mixing up solar cells (make electricity) and solar panels (heat water).
- Writing "the generator makes energy". It transfers energy; it does not create it.
- Giving an efficiency above 100%. Check you divided useful by total, not the other way round.

## Exam tips

- When asked for an advantage or disadvantage, be specific. "Bad for the environment" earns nothing; "releases carbon dioxide, which adds to climate change" earns the mark.
- Learn the order: boiler, then turbine, then generator.
- For "reliable", think: does it work all the time? Wind and solar do not; fossil fuels, nuclear and geothermal do.`,
  "1.7.4": `## What you need to know

- That **power** is the work done per unit time, or the energy transferred per unit time.
- How to use **P = W ÷ t** and **P = ΔE ÷ t**.

## Key words

| Word | Meaning |
|---|---|
| Power | How fast work is done, or how fast energy is transferred |
| Watt (W) | The unit of power. 1 W = 1 joule per second |
| Kilowatt (kW) | 1000 W |
| Megawatt (MW) | 1 000 000 W |

## What power means

Two students carry the same box up the same stairs. They do the same work. But the one who runs up does it in less time. The runner has more **power**.

**Power** is how fast work is done, or how fast energy is transferred.

> **power = work done ÷ time taken**, or **P = W ÷ t**

> **power = energy transferred ÷ time taken**, or **P = ΔE ÷ t**

| Symbol | Means | Unit |
|---|---|---|
| P | power | watts (W) |
| W | work done | joules (J) |
| ΔE | energy transferred | J |
| t | time | seconds (s) |

A 60 W lamp transfers 60 J of energy every second.

| Device | Typical power |
|---|---|
| Phone charger | 5 W |
| LED lamp | 10 W |
| Laptop | 60 W |
| Kettle | 2000 W (2 kW) |
| Car engine | 100 000 W (100 kW) |
| Large power station | 1 000 000 000 W (1000 MW) |

## Calculating power

**Problem:** A student of weight 600 N runs up stairs 5.0 m high in 10 s. Find her power.

1. Work done against gravity = force × distance = 600 × 5.0 = 3000 J.
2. P = W ÷ t = 3000 ÷ 10 = 300 W.

**Answer:** 300 W

If she walked up in 20 s instead, her power would be 3000 ÷ 20 = 150 W. Same work, longer time, less power.

### Real-life example: boiling a kettle

A 2000 W kettle is switched on for 2 minutes.

**Problem:** How much energy does it transfer?

1. Change the time to seconds: 2 minutes = 120 s.
2. P = ΔE ÷ t, so ΔE = P × t.
3. ΔE = 2000 × 120 = 240 000 J.

**Answer:** 240 000 J (240 kJ)

### Real-life example: a lift motor

A lift motor does 45 000 J of work in 15 s.

**Problem:** What is its power output?

1. P = W ÷ t = 45 000 ÷ 15.
2. P = 3000 W.

**Answer:** 3000 W (3 kW)

## Common mistakes

- Leaving time in minutes or hours. Always change it to **seconds**.
- Mixing up W for watts (the unit) and W for work done (the quantity).
- Thinking more power means more work. More power means the work is done **faster**.

## Exam tips

- Remember "1 watt = 1 joule per second". It helps you check units.
- Change kW to W (× 1000) before calculating, unless the question wants the answer in kW.`,
  "1.8": `## What you need to know

- What **pressure** is and how to use **p = F ÷ A**.
- How pressure changes with **force** and **area**, with everyday examples.
- That pressure under a liquid gets bigger with **depth** and with the **density** of the liquid.
- Extended and O Level: how to calculate the change in liquid pressure with **Δp = ρgΔh**.
- O Level only: pressure acts **at right angles** to a surface, and the **liquid barometer**.

## Key words

| Word | Meaning |
|---|---|
| Pressure | Force per unit area: how concentrated a force is |
| Area | The size of the surface the force pushes on |
| Pascal (Pa) | The unit of pressure. 1 Pa = 1 N/m² |
| Depth | How far below the surface of a liquid |
| Atmospheric pressure | The pressure of the air around us, about 100 000 Pa at sea level |
| Barometer | An instrument that measures atmospheric pressure |

## What pressure is

Push a drawing pin into a board with your thumb. The flat head does not hurt your thumb, but the sharp point goes into the wood. The **same force** acts on both ends. The difference is the **area**.

**Pressure** is force per unit area.

> **pressure = force ÷ area**, or **p = F ÷ A**

| Symbol | Means | Unit |
|---|---|---|
| p | pressure | pascals (Pa), which are N/m² |
| F | force (acting at right angles to the surface) | N |
| A | area | m² |

![The same brick resting on its large face gives low pressure, and standing on its small end gives high pressure](/images/physics/1-8-brick.svg)

**Problem:** A brick weighs 20 N. Lying flat, it rests on 0.020 m². Standing on its end, it rests on 0.0050 m². Find the pressure on the ground each way.

1. Lying flat: p = 20 ÷ 0.020 = 1000 Pa.
2. Standing on its end: p = 20 ÷ 0.0050 = 4000 Pa.

**Answer:** 1000 Pa flat, 4000 Pa on its end. The same weight on a quarter of the area gives four times the pressure.

## Force, area and everyday examples

| To get... | Use... | Examples |
|---|---|---|
| High pressure | A big force or a small area | Knife blade, needle, drawing pin point, football boot studs, nail |
| Low pressure | A small force or a big area | Snowshoes, wide tractor tyres, camel's wide feet, wide straps on a school bag, foundations of a building |

### Real-life example: high heels and an elephant

A woman weighing 600 N stands on one stiletto heel with an area of 1 cm² (0.0001 m²). An elephant weighing 50 000 N stands on four feet with a total area of 0.4 m².

1. Woman: p = 600 ÷ 0.0001 = 6 000 000 Pa.
2. Elephant: p = 50 000 ÷ 0.4 = 125 000 Pa.

**Answer:** The heel presses on the floor with about 48 times more pressure than the elephant. That is why stiletto heels can dent wooden floors.

> To change cm² into m², divide by 10 000. So 1 cm² = 0.0001 m².

## Pressure in liquids

The deeper you go in a liquid, the more liquid is above you pressing down. So:

- Pressure **increases with depth**.
- Pressure is bigger in a **denser** liquid at the same depth.

![A tall can of water with three holes at different heights: the jet from the lowest hole shoots out furthest, because the pressure is greatest at the bottom](/images/physics/1-8-depth.svg)

Real-life examples:

- A **dam** is much thicker at the bottom, where the water pressure is greatest.
- Your **ears hurt** when you dive to the bottom of a deep swimming pool.
- **Submarines** must have very strong hulls to go deep.
- The **water tank** for a building is put on the roof, high up, so the water has enough pressure at the taps below.

## Extended and O Level: calculating liquid pressure

> **Extended and O Level only.** IGCSE Core students can skip from here to Common mistakes.

> **Δp = ρ × g × Δh**

| Symbol | Means | Unit |
|---|---|---|
| Δp | change in pressure | Pa |
| ρ | density of the liquid | kg/m³ |
| g | gravitational field strength | N/kg (9.8 on Earth) |
| Δh | change in depth | m |

**Problem:** A diver goes 10 m below the surface of a lake. The water's density is 1000 kg/m³. How much bigger is the pressure on her than at the surface? (g = 9.8 N/kg)

1. Δp = ρ × g × Δh = 1000 × 9.8 × 10.
2. Δp = 98 000 Pa.

**Answer:** 98 000 Pa. That is about the same as the whole atmosphere pressing on her again.

**Problem:** At what depth in sea water (density 1030 kg/m³) is the extra pressure 206 000 Pa? (g = 10 N/kg)

1. Δh = Δp ÷ (ρ × g).
2. Δh = 206 000 ÷ (1030 × 10) = 206 000 ÷ 10 300 = 20 m.

**Answer:** 20 m

> The density must be in **kg/m³**. If a question gives g/cm³, multiply by 1000 first.

## O Level only: direction of pressure and the barometer

> **O Level only.** IGCSE students can skip from here to Common mistakes.

### Pressure acts at right angles to a surface

The pressure of a liquid or a gas pushes **at right angles** (perpendicular) to any surface it touches.

**Experiment:** fill a plastic bottle that has several small holes all round it with water. The jets come out **at right angles** to the surface of the bottle at each hole, in every direction. At the same depth, the jets are the same length, showing the pressure is the same in all directions.

### The liquid barometer

A **liquid barometer** measures **atmospheric pressure**.

![A mercury barometer: a glass tube upside down in a dish of mercury, with a vacuum at the top and a mercury column 760 mm above the surface in the dish](/images/physics/1-8-barometer.svg)

1. A long glass tube is filled with mercury and turned upside down in a dish of mercury.
2. The mercury falls a little, leaving a **vacuum** (nothing) at the top.
3. The air presses down on the mercury in the dish. This holds up the column in the tube.
4. The **height of the column** measures atmospheric pressure. At sea level it is about **760 mm** of mercury.

**Problem:** Use Δp = ρgΔh to find atmospheric pressure from a 0.76 m mercury column. (ρ of mercury = 13 600 kg/m³, g = 9.8 N/kg)

1. p = 13 600 × 9.8 × 0.76.
2. p = 101 000 Pa (to 3 s.f.).

**Answer:** about 101 000 Pa

> The height depends only on the air pressure, not on how wide the tube is or whether it is tilted. On a high mountain the air pressure is lower, so the column is shorter.

## Common mistakes

- Using an area in cm² with a force in N and calling the answer Pa. Change the area to m² first.
- Thinking a bigger area gives a bigger pressure. It is the other way round.
- Forgetting that liquid pressure depends on depth, not on the shape or width of the container.
- Using density in g/cm³ in Δp = ρgΔh.

## Exam tips

- To explain an everyday example, use the pattern: "bigger area, so smaller pressure, so it does not sink into the snow".
- Give pressure in Pa (or N/m²). 1 kPa = 1000 Pa.
- For liquid pressure questions, mention both depth and density.`,
  "2.1.1": `## What you need to know

- The properties that make **solids**, **liquids** and **gases** different.
- The names for the **changes of state**: melting, freezing (solidification), boiling, evaporation and condensation.

## Key words

| Word | Meaning |
|---|---|
| State of matter | Solid, liquid or gas |
| Melting | Solid turning into liquid |
| Freezing (solidification) | Liquid turning into solid |
| Boiling | Liquid turning into gas, all through the liquid, at the boiling point |
| Evaporation | Liquid turning into gas from the surface only, at any temperature |
| Condensation | Gas turning into liquid |
| Fixed shape | Keeps its shape without a container |
| Compress | Squash into a smaller volume |

## The three states of matter

Everything around you is a solid, a liquid or a gas. Ice, water and steam are the same substance in its three states.

| Property | Solid | Liquid | Gas |
|---|---|---|---|
| Shape | Fixed shape | Takes the shape of its container | Fills the whole container |
| Volume | Fixed volume | Fixed volume | No fixed volume: spreads out to fill the space |
| Can it flow? | No | Yes | Yes |
| Can it be compressed (squashed)? | Almost not at all | Almost not at all | Yes, easily |
| Density | High | High (usually a little less than the solid) | Very low |
| Example | Ice, a brick, a coin | Water, oil, milk | Steam, air, the gas in a balloon |

### Real-life examples

- You can **squash** a sealed syringe full of air, but not one full of water. Gases compress easily; liquids do not.
- Water poured from a jug into a glass takes the **shape** of the glass, but the **volume** stays the same.
- A smell from the kitchen spreads through the whole house. A gas **fills** all the space it can reach.

## Changes of state

![A diagram of the three states with arrows between them: melting from solid to liquid, freezing from liquid to solid, boiling and evaporation from liquid to gas, and condensation from gas to liquid](/images/physics/2-1-1-changes.svg)

| Change | From | To | Everyday example |
|---|---|---|---|
| Melting | Solid | Liquid | Ice cream melting on a hot day |
| Freezing (solidification) | Liquid | Solid | Water turning to ice in the freezer |
| Boiling | Liquid | Gas | Water bubbling in a kettle at 100 °C |
| Evaporation | Liquid | Gas | Wet clothes drying on a washing line |
| Condensation | Gas | Liquid | Water drops forming on a cold glass of juice |

> Melting and freezing are opposites. Boiling (or evaporation) and condensation are opposites.

> Solids turning straight into gases, and gases turning straight into solids, are not in your syllabus.

## Common mistakes

- Saying a liquid has a fixed shape. It has a fixed **volume**, but takes the **shape** of its container.
- Calling condensation "evaporation" or the other way round. Condensation is gas to liquid.
- Thinking steam is the white cloud above a kettle. Steam is invisible. The white cloud is tiny drops of water that have already condensed.

## Exam tips

- Learn the property table. Questions often ask for "one property of a gas that a solid does not have".
- Use the exact names of the changes of state. "Solidification" and "freezing" both earn the mark.`,
  "2.1.2": `## What you need to know

- How the particles in solids, liquids and gases are **arranged**, how far apart they are (**separation**) and how they **move**, with simple particle diagrams.
- How particle motion is linked to **temperature**, and what **absolute zero** (−273 °C) is.
- How a gas produces **pressure** by its particles hitting surfaces.
- IGCSE only: **Brownian motion** as evidence for moving particles.
- Extended and O Level: how the **forces** and **distances** between particles explain the properties of each state, and pressure as **force per unit area**.

## Key words

| Word | Meaning |
|---|---|
| Particle | A tiny piece of matter: an atom, a molecule, an ion or an electron |
| Kinetic particle model | The idea that all matter is made of tiny particles that are always moving |
| Separation | How far apart the particles are |
| Kinetic energy | Energy a particle has because it is moving |
| Absolute zero | The lowest possible temperature, −273 °C, where particles have the least kinetic energy |
| Gas pressure | The force per unit area made by gas particles hitting a surface |

## The particle model

All matter is made of tiny **particles** (atoms, molecules or ions) that are always moving. This is the **kinetic particle model**. ("Kinetic" means "to do with movement".)

![Particle diagrams: a solid with particles packed in a regular pattern, a liquid with particles close together but jumbled, and a gas with particles far apart moving fast in all directions](/images/physics/2-1-2-particles.svg)

| | Solid | Liquid | Gas |
|---|---|---|---|
| Arrangement | Regular pattern (a lattice) | Random, jumbled | Random |
| Separation | Very close, touching | Close, mostly touching | Far apart, about 10 times further than in a liquid |
| Motion | Vibrate about fixed positions | Move around each other, slide past | Move fast, in straight lines, in all directions, at random |

### Real-life example: why can you pour water but not ice?

1. In ice (a solid), the particles are held in fixed positions. They can only vibrate, so the ice keeps its shape.
2. In water (a liquid), the particles can slide past each other. So water flows and takes the shape of the glass.
3. In steam (a gas), the particles are far apart and fly about freely. So steam spreads out and can be squashed.

## Temperature and particle motion

When you heat something, its particles **move faster**. They have more **kinetic energy**.

| Temperature | What the particles do |
|---|---|
| Higher | Move or vibrate faster: more kinetic energy |
| Lower | Move or vibrate more slowly: less kinetic energy |
| Absolute zero, −273 °C | Have the least possible kinetic energy. Nothing can be colder |

> There is no upper limit to temperature, but there is a lower limit: **absolute zero, −273 °C**. At absolute zero the particles have the least kinetic energy they can ever have.

## Gas pressure

Gas particles move fast in all directions. When they **hit the walls** of their container, they push on them. Millions of these collisions every second make a steady force on the wall. This is **gas pressure**.

1. Each particle hits the wall and bounces off.
2. Each collision gives the wall a tiny push.
3. All the pushes together make a force on the wall.
4. More collisions per second, or harder collisions, make a bigger pressure.

**Real-life example:** when you pump up a bicycle tyre, you push more air particles into it. More particles hit the inside of the tyre every second, so the pressure goes up and the tyre feels hard.

## IGCSE only: Brownian motion

> **IGCSE only (Core and Extended).** O Level students can skip this section.

### What you see

If you look through a microscope at **smoke in air** (or pollen grains in water), you see tiny bright specks **jiggling about at random**. This random movement is called **Brownian motion**.

![A smoke cell under a microscope, and the random zigzag path of one smoke particle as it is hit by air molecules](/images/physics/2-1-2-brownian.svg)

### What it shows

1. The smoke specks are **microscopic particles**: small, but big enough to see with a microscope.
2. They are being hit, on all sides, by **air molecules** that are far too small to see.
3. The molecules hit at random, so at any moment more hit one side than the other. The speck gets knocked one way, then another.
4. This is **evidence for the kinetic particle model**: it shows that the air molecules really are moving fast and at random.

### IGCSE Extended: why the specks move

The air **molecules** are tiny, but they move **very fast**. When a fast molecule hits a much bigger, slower **microscopic particle** (a smoke speck), it gives it a push. Many collisions in random directions make the speck follow a random zigzag path.

> Be careful with words. The **molecules** of air are what you cannot see. The **smoke particles** (microscopic particles) are what you can see moving. Do not say "you can see the air molecules moving".

## Extended and O Level: forces between particles

> **Extended and O Level only.** IGCSE Core students can skip from here to Common mistakes.

### Forces and distances explain the properties

The particles (atoms, molecules, ions and electrons) attract each other. How strong these forces are, and how far apart the particles are, explains why each state behaves as it does.

| | Solid | Liquid | Gas |
|---|---|---|---|
| Forces between particles | Strong | Weaker, but still important | Almost none, except during collisions |
| Distance between particles | Very small | Small | Large |
| So the state... | Keeps a fixed shape and volume | Keeps a fixed volume, but can flow | Has no fixed shape or volume, and is easy to compress |

1. A solid keeps its shape because strong forces hold each particle in place.
2. A liquid keeps its volume because the forces still hold the particles close together. But the particles have enough energy to move past each other, so it flows.
3. A gas spreads out because the forces are too weak to hold the fast particles together. There is lots of empty space, so it is easy to compress.

### Pressure as force per unit area

When gas particles hit a surface, each collision exerts a force on it. Pressure is this **force per unit area** of the surface (p = F ÷ A from topic 1.8).

## Common mistakes

- Drawing gas particles close together. In a gas they are far apart.
- Saying particles in a solid do not move. They **vibrate** about fixed positions.
- Saying particles expand when heated. The particles stay the same size; they move faster and further apart.
- Saying the smoke particles in Brownian motion are molecules. The smoke specks are hit **by** the air molecules.

## Exam tips

- In particle diagrams, draw solid particles in neat rows touching, liquid particles touching but jumbled, and gas particles spread far apart.
- When you explain gas pressure, use the words "particles", "collide with the walls", "force" and "per unit area".
- Remember absolute zero as **−273 °C**. It comes up again in topic 2.1.3.`,
  "2.1.3": `## What you need to know

- How the pressure of a fixed mass of gas changes when you change its **temperature** (at constant volume) or its **volume** (at constant temperature), explained with particles.
- How to convert between **kelvin** and **degrees Celsius**: **T (in K) = θ (in °C) + 273**.
- Extended and O Level: how to use **pV = constant** (p₁V₁ = p₂V₂) and its graph.
- O Level only: how the **volume** of a gas changes with **temperature** at constant pressure.

## Key words

| Word | Meaning |
|---|---|
| Fixed mass of gas | The amount of gas does not change: none gets in or out |
| Constant volume | The container cannot get bigger or smaller |
| Constant temperature | The gas stays at the same temperature |
| Kelvin (K) | The unit of the absolute temperature scale. 0 K is absolute zero |
| Absolute zero | 0 K, which is −273 °C |

## Pressure and temperature (constant volume)

Heat a gas in a sealed, rigid container and its pressure goes **up**.

1. The particles gain kinetic energy and move **faster**.
2. They hit the walls **more often** (more collisions per second).
3. They also hit the walls **harder**.
4. So the force on the walls increases, and the **pressure increases**.

**Real-life examples:**

- Car tyres have a higher pressure after a long drive, because the air inside gets warm.
- An aerosol can says "Do not heat". Heating it raises the pressure inside and it could burst.
- A football left in the hot sun feels harder, because the air inside is at a higher pressure.

## Pressure and volume (constant temperature)

Squash a gas into a smaller volume (without changing its temperature) and its pressure goes **up**.

![A gas in a cylinder with a piston. When the piston is pushed in, the same particles are in a smaller space, so they hit the walls more often and the pressure rises](/images/physics/2-1-3-compress.svg)

1. The same number of particles is now in a **smaller space**.
2. The particles still move at the same speed (same temperature).
3. But they hit each part of the walls **more often**, because they have less far to travel.
4. So the **pressure increases**.

**Real-life example:** put your finger over the end of a bicycle pump and push the handle in. It gets harder and harder to push, because the pressure of the trapped air keeps rising.

## The kelvin temperature scale

The **kelvin scale** starts at **absolute zero**. So 0 K is the coldest possible temperature. One kelvin is the same size as one degree Celsius.

> **T (in K) = θ (in °C) + 273**

| | °C | K |
|---|---|---|
| Absolute zero | −273 | 0 |
| Water freezes | 0 | 273 |
| Room temperature | 27 | 300 |
| Water boils | 100 | 373 |

**Problem:** Change 27 °C into kelvin, and 350 K into °C.

1. T = 27 + 273 = 300 K.
2. θ = T − 273 = 350 − 273 = 77 °C.

**Answer:** 300 K and 77 °C

> Write kelvin as "K", not "°K". Temperatures in kelvin are never negative.

## Extended and O Level: pV = constant

> **Extended and O Level only.** IGCSE Core students can skip from here to Common mistakes.

For a **fixed mass of gas** at **constant temperature**, pressure × volume stays the same.

> **pV = constant**, so **p₁V₁ = p₂V₂**

| Symbol | Means |
|---|---|
| p₁, V₁ | Pressure and volume at the start |
| p₂, V₂ | Pressure and volume at the end |

You can use any units, as long as both pressures use the same unit and both volumes use the same unit.

**Problem:** A syringe holds 60 cm³ of air at 100 kPa. The end is sealed and the plunger is pushed in until the volume is 20 cm³. The temperature does not change. Find the new pressure.

1. p₁V₁ = p₂V₂.
2. 100 × 60 = p₂ × 20.
3. p₂ = 6000 ÷ 20 = 300 kPa.

**Answer:** 300 kPa. The volume is a third, so the pressure is three times bigger.

**Problem:** A bubble of gas has a volume of 2.0 cm³ at the bottom of a lake, where the pressure is 300 kPa. What is its volume at the surface, where the pressure is 100 kPa? (Assume the temperature stays the same.)

1. p₁V₁ = p₂V₂.
2. 300 × 2.0 = 100 × V₂.
3. V₂ = 600 ÷ 100 = 6.0 cm³.

**Answer:** 6.0 cm³. The bubble gets bigger as it rises.

### The graph of pressure against volume

![A graph of pressure against volume for a gas at constant temperature: a curve that falls steeply at small volumes and flattens out at large volumes, passing through 100 kPa at 60 cm³ and 300 kPa at 20 cm³](/images/physics/2-1-3-pv-graph.svg)

1. The curve goes **down**: bigger volume, smaller pressure.
2. It is a **curve**, not a straight line. Doubling the volume halves the pressure.
3. Every point on the curve gives the same value of p × V.

## O Level only: volume and temperature (constant pressure)

> **O Level only.** IGCSE students can skip from here to Common mistakes.

Heat a gas that is free to expand (so its pressure stays the same) and its **volume increases**.

1. The particles move faster and hit the walls harder and more often.
2. If the container can expand (like a balloon or a moving piston), the walls are pushed outwards.
3. The gas takes up more space until the pressure is back to its starting value.

**Real-life examples:**

- A balloon taken from a cold room into warm sunshine gets bigger.
- A hot-air balloon: heating the air makes it expand, so it becomes less dense than the cold air outside and rises.

## Common mistakes

- Forgetting to add 273 when changing °C to K.
- Saying the particles hit the walls harder when a gas is squashed at constant temperature. Their speed is the same; they just hit **more often**.
- Using pV = constant when the temperature changes. It only works at constant temperature.
- Drawing the pressure-volume graph as a straight line.

## Exam tips

- In particle explanations, always say what happens to the **speed** of the particles, the **number of collisions per second**, and the **pressure**.
- For pV = constant, write p₁V₁ = p₂V₂ first, then put the numbers in.
- Check your answer makes sense: smaller volume should give a bigger pressure.`,
  "2.2.1": `## What you need to know

- That solids, liquids and gases **expand** when they are heated (at constant pressure).
- Everyday **uses** and **problems** caused by thermal expansion, including the **liquid-in-glass thermometer**.
- Extended and O Level: how to explain expansion with **particles**, and why gases expand most and solids least.

## Key words

| Word | Meaning |
|---|---|
| Thermal expansion | Getting bigger when heated |
| Contraction | Getting smaller when cooled |
| Expansion gap | A small gap left so a structure has room to expand on hot days |
| Liquid-in-glass thermometer | A thermometer where a liquid (like alcohol or mercury) expands up a thin glass tube |

## Things expand when heated

Almost everything gets bigger when it gets hotter, and smaller when it cools down.

| State | How much it expands |
|---|---|
| Solid | A very small amount |
| Liquid | More than a solid |
| Gas | Much more than a liquid |

You do not notice a steel ruler getting longer in the sun, but a balloon in the sun gets visibly bigger.

## Everyday problems caused by expansion

![A bridge with an expansion gap at one end, closed on a hot day and open on a cold day, and overhead power cables that sag in summer and are tighter in winter](/images/physics/2-2-1-gaps.svg)

| Example | Problem | Solution |
|---|---|---|
| Bridges | A long steel or concrete bridge expands on hot days and could crack or buckle | Leave **expansion gaps** at the ends, often with rollers |
| Railway tracks | Rails can bend out of shape in the heat | Small gaps between rail sections, or rails laid under tension |
| Power cables | Cables sag in summer | Hang them with some slack, so they do not snap when they contract in winter |
| Glass | Thick glass can crack if boiling water is poured in quickly | Use heat-proof glass, or warm the glass first |
| Pavements and concrete roads | Slabs push against each other in the heat | Leave gaps filled with soft material between slabs |

## Everyday uses of expansion

- **Liquid-in-glass thermometer** (see below).
- **Loosening a jar lid:** run hot water over a tight metal lid. The metal expands more than the glass, so the lid comes off more easily.
- **Fitting a metal ring or wheel rim:** heat the ring so it expands and slides on, then it shrinks tight as it cools.

## The liquid-in-glass thermometer

![A liquid-in-glass thermometer: a bulb of liquid at the bottom, a very thin tube (capillary) up the middle, and a scale in degrees Celsius](/images/physics/2-2-1-thermometer.svg)

1. A small **bulb** holds the liquid (often coloured alcohol).
2. When the temperature rises, the liquid **expands**.
3. The only place it can go is up a very **thin tube** (the capillary), so a small expansion makes the thread rise a long way.
4. The height of the thread shows the temperature on the scale.

> A thin tube makes the thermometer more sensitive: a small temperature change gives a big change in length.

## Extended and O Level: explaining expansion with particles

> **Extended and O Level only.** IGCSE Core students can skip from here to Common mistakes.

When something is heated, its particles gain kinetic energy and **move or vibrate more**. They push each other a little **further apart**, so the whole object takes up more space.

| State | Forces between particles | So the expansion is... |
|---|---|---|
| Solid | Strong forces hold particles tightly in place | Smallest: particles vibrate a bit more but cannot move far |
| Liquid | Weaker forces | Bigger: particles move about and spread out more |
| Gas | Almost no forces | Biggest: nothing holds the fast particles together |

> The particles themselves do **not** get bigger. The **spaces between them** get bigger.

## Common mistakes

- Saying the particles expand. The particles stay the same size; they move further apart.
- Saying solids expand most. Gases expand most, then liquids, then solids.
- Forgetting the opposite effect: things **contract** when they cool, which is why cables need slack.

## Exam tips

- For "explain why a bridge has gaps", say: the bridge **expands** on hot days; without gaps it would push against the ends and could **buckle or crack**.
- For particle explanations, use: "particles gain kinetic energy, vibrate more, move further apart".`,
  "2.2.2": `## What you need to know

- That when an object's temperature rises, its **internal energy** increases.
- Extended and O Level: that a temperature rise means the **average kinetic energy** of the particles increases.
- Extended and O Level: what **specific heat capacity** is, how to use **c = ΔE ÷ (mΔθ)**, and the experiments to measure it for a solid and a liquid.

## Key words

| Word | Meaning |
|---|---|
| Internal energy | The total energy of all the particles in an object |
| Temperature | How hot something is. It goes up when the particles' average kinetic energy goes up |
| Specific heat capacity | The energy needed to raise the temperature of 1 kg of a substance by 1 °C |
| Δθ (delta theta) | Change in temperature |

## Temperature and internal energy

Everything is made of particles that move. The total energy stored by all the particles is the object's **internal energy**.

When you heat something and its **temperature rises**, its **internal energy increases**.

**Real-life example:** a pan of water on a cooker. Energy from the flame goes into the water's internal store, and its temperature rises.

## Extended and O Level: specific heat capacity

> **Extended and O Level only.** IGCSE Core students can skip from here to Common mistakes.

### Temperature and kinetic energy

A rise in temperature means the **average kinetic energy of all the particles** in the object goes up. The particles move or vibrate faster on average.

### What specific heat capacity means

Heat 1 kg of water and 1 kg of sand with the same amount of energy. The sand gets much hotter. Different materials need different amounts of energy to warm up.

The **specific heat capacity**, c, is the energy needed **per unit mass per unit temperature increase**: the energy to warm 1 kg by 1 °C.

> **c = ΔE ÷ (m × Δθ)**, so **ΔE = m × c × Δθ**

| Symbol | Means | Unit |
|---|---|---|
| c | specific heat capacity | J/(kg °C) |
| ΔE | energy transferred | J |
| m | mass | kg |
| Δθ | change in temperature | °C |

| Material | c in J/(kg °C) |
|---|---|
| Water | 4200 |
| Cooking oil | 2000 |
| Aluminium | 900 |
| Sand (dry) | 800 |
| Copper | 390 |

Water has a very **high** specific heat capacity. It takes a lot of energy to warm up, and it gives out a lot as it cools.

**Problem:** How much energy is needed to heat 0.50 kg of water from 20 °C to 100 °C in a kettle? (c = 4200 J/(kg °C))

1. Δθ = 100 − 20 = 80 °C.
2. ΔE = m × c × Δθ = 0.50 × 4200 × 80.
3. ΔE = 168 000 J.

**Answer:** 168 000 J (168 kJ)

### Real-life examples

- **Hot sand, cool sea:** on a sunny beach the sand gets very hot, but the sea stays cool. Water's specific heat capacity is about 5 times bigger than sand's.
- **Central heating and car engines** use water to carry energy, because water stores a lot of energy for each degree.
- **A hot-water bottle** stays warm for a long time because the water releases a lot of energy as it cools.

### Experiment: specific heat capacity of a solid

![An aluminium block with an electric heater in one hole and a thermometer in another, wrapped in insulation, with the heater connected to a power supply](/images/physics/2-2-2-block.svg)

1. Measure the **mass** of the metal block on a balance.
2. Put an electric heater in one hole and a thermometer in the other. A drop of oil in the thermometer hole helps good contact.
3. Wrap the block in **insulation** to cut energy losses.
4. Record the **starting temperature**.
5. Switch the heater on for a measured **time** (for example 270 s). Use a heater of known **power**.
6. Switch off. Record the **highest temperature** reached.
7. Energy supplied ΔE = power × time.
8. Use c = ΔE ÷ (m × Δθ).

**Problem:** A 1.0 kg aluminium block is heated by a 50 W heater for 270 s. Its temperature rises from 20.0 °C to 35.0 °C. Find c.

1. ΔE = power × time = 50 × 270 = 13 500 J.
2. Δθ = 35.0 − 20.0 = 15.0 °C.
3. c = 13 500 ÷ (1.0 × 15.0) = 900 J/(kg °C).

**Answer:** 900 J/(kg °C)

> Real results are usually a little **too high**. Some energy escapes to the air, so not all of it warms the block. Insulation reduces this error.

### Experiment: specific heat capacity of a liquid

1. Measure the **mass** of an empty beaker, add water, and measure again. The difference is the mass of water.
2. Put in a heater and a thermometer. **Stir** the water so it heats evenly.
3. Record the starting temperature, heat for a measured time, record the final temperature.
4. Use ΔE = power × time, then c = ΔE ÷ (m × Δθ).

**Problem:** 0.20 kg of water is heated by a 40 W heater for 210 s. The temperature rises by 10 °C. Find c.

1. ΔE = 40 × 210 = 8400 J.
2. c = 8400 ÷ (0.20 × 10) = 4200 J/(kg °C).

**Answer:** 4200 J/(kg °C)

## Common mistakes

- Mixing up temperature and internal energy. A bath of warm water has much more internal energy than a cup of hot tea, even though the tea is hotter.
- Using the final temperature instead of the **change** in temperature.
- Using mass in grams. Change it to kg.
- Forgetting to stir the liquid in the experiment.

## Exam tips

- Learn the definition word for word: "the energy required per unit mass per unit temperature increase".
- In experiment questions, mention: measure mass, insulate, measure time and power, find the temperature rise, then use the equation.
- Say why the answer may be too big: energy lost to the surroundings.`,
  "2.2.3": `## What you need to know

- That **melting** and **boiling** take in energy **without a change in temperature**.
- The melting and boiling points of water: **0 °C** and **100 °C** at standard atmospheric pressure.
- How to explain **condensation** and **solidification** with particles.
- That **evaporation** is the escape of the more energetic particles from the surface of a liquid, and that it **cools** the liquid.
- Extended and O Level: the differences between **boiling and evaporation**, what affects **how fast** a liquid evaporates, and how evaporation cools things it touches.
- O Level only: **latent heat** explained with particles and the forces between them.

## Key words

| Word | Meaning |
|---|---|
| Melting point | The temperature at which a solid melts (and the liquid freezes) |
| Boiling point | The temperature at which a liquid boils |
| Evaporation | Particles escaping from the surface of a liquid, at any temperature |
| Condensation | Gas turning into a liquid |
| Solidification | Liquid turning into a solid (freezing) |
| Latent heat | Energy taken in or given out during a change of state, with no change of temperature |

## Melting and boiling: energy in, no temperature change

Put ice from the freezer in a pan and heat it steadily. Measure the temperature every minute.

![A heating curve for water: temperature rises from minus 20 °C to 0 °C, stays flat at 0 °C while the ice melts, rises to 100 °C, stays flat at 100 °C while the water boils, then rises again as steam](/images/physics/2-2-3-heating-curve.svg)

| Part of the graph | What is happening | Temperature |
|---|---|---|
| A | Ice warming up | Rising |
| B (flat) | Ice **melting** | Stays at **0 °C** |
| C | Water warming up | Rising |
| D (flat) | Water **boiling** | Stays at **100 °C** |
| E | Steam warming up | Rising |

During melting and boiling, energy is still going in, but the **temperature does not change**. The energy is being used to change the state.

> Water melts at **0 °C** and boils at **100 °C** at standard atmospheric pressure (sea level).

## Condensation and solidification

These are the opposites of boiling and melting. Energy is **given out**.

1. **Condensation:** gas particles cool and slow down. When they hit a cold surface, they lose energy and cannot escape each other. They come close together and form a liquid. Example: drops on a bathroom mirror after a shower.
2. **Solidification (freezing):** liquid particles slow down as they cool. At the freezing point they stop sliding past each other and settle into a fixed, regular pattern. Example: water in an ice tray.

## Evaporation

In a liquid, the particles move at **different speeds**. Some are fast, some slow.

![Particles in a liquid: a few of the fastest particles near the surface escape into the air, leaving slower particles behind](/images/physics/2-2-3-evaporation.svg)

1. Some of the **faster, more energetic** particles near the surface have enough energy to **escape** into the air.
2. This is **evaporation**. It happens at **any** temperature, not just at the boiling point.
3. The particles left behind are, on average, the **slower** ones.
4. So the average kinetic energy of the liquid goes down: **the liquid cools**.

**Real-life examples:**

- You feel cold getting out of a swimming pool, as the water evaporates from your skin.
- Sweating cools you down.
- Wet clothes dry on a washing line even though the water never boils.

## Extended and O Level: more on evaporation

> **Extended and O Level only.** IGCSE Core students can skip from here to Common mistakes.

### Boiling and evaporation compared

| | Evaporation | Boiling |
|---|---|---|
| Where it happens | Only at the surface | All through the liquid (bubbles form inside) |
| Temperature | Any temperature | Only at the boiling point |
| Speed | Slow | Fast |
| Bubbles? | No | Yes |
| Effect on the liquid's temperature | Cools it | Temperature stays the same while it boils |

### What makes evaporation faster

| Factor | Faster evaporation when... | Why | Example |
|---|---|---|---|
| Temperature | The liquid is **hotter** | More particles have enough energy to escape | Clothes dry faster on a hot day |
| Surface area | The surface is **bigger** | More particles are at the surface, ready to escape | Spreading clothes out, a puddle drying faster than a glass of water |
| Air movement | Air **moves** over the surface (wind, a fan) | Escaped particles are carried away before they can fall back in | Clothes dry faster on a windy day |

### How evaporation cools an object

When a liquid evaporates from an object (like sweat on your skin), the escaping particles take energy away. The liquid cools, so it is **colder than the object**. Energy then flows from the object into the liquid. So the **object cools too**.

**Real-life example:** a clay water pot (matka). Water slowly seeps through the clay and evaporates from the outside. This cools the pot and the water inside, even on a hot day.

## O Level only: latent heat

> **O Level only.** IGCSE students can skip from here to Common mistakes.

**Latent heat** is the energy taken in or given out when a substance changes state, with **no change in temperature**.

| Change | What the energy does |
|---|---|
| Melting | Breaks some of the **forces** holding particles in their fixed positions, so they can slide past each other |
| Boiling | Overcomes the **forces** between particles completely, and pushes them far apart |
| Condensing and freezing | Particles come closer together and the forces pull them in. Energy is **given out** |

1. While ice is melting, the energy going in does not make the particles move faster on average, so the temperature stays at 0 °C.
2. Instead, it is used to **break the bonds** (forces of attraction) between the particles.
3. Boiling needs much more energy than melting, because the particles must be pulled completely apart.

**Real-life example:** a burn from steam at 100 °C is worse than a burn from water at 100 °C. As the steam condenses on your skin, it gives out its latent heat as well.

## Common mistakes

- Saying the temperature rises while ice melts. It stays at 0 °C until all the ice has melted.
- Saying evaporation only happens at 100 °C. It happens at any temperature.
- Saying evaporation happens because the liquid is heated. The fastest particles escape, so the liquid **cools**.

## Exam tips

- In a heating curve question, point to the flat parts and say "changing state: energy is going in but the temperature does not change".
- For evaporation cooling, use: "the **more energetic** particles escape, so the **average kinetic energy** of the remaining particles decreases, so the temperature falls".
- Remember the three factors for evaporation: **temperature, surface area, air movement**.`,
  "2.3.1": `## What you need to know

- What **conduction** is, and which materials are good **conductors** and which are **insulators**.
- Experiments that show the difference between good and bad thermal conductors.
- Extended and O Level: how conduction works in solids (**lattice vibrations**), and why metals are best (**free electrons**).
- Extended only: why gases and most liquids conduct badly, and solids that are in between.

## Key words

| Word | Meaning |
|---|---|
| Conduction | Thermal energy passing through a material from particle to particle, without the material moving |
| Thermal conductor | A material that lets thermal energy pass through easily, such as copper |
| Thermal insulator | A material that is a bad conductor, such as wood, plastic or air |
| Lattice | The regular pattern of particles in a solid |
| Free (delocalised) electrons | Electrons in a metal that are not tied to one atom and can move through it |

## Conductors and insulators

Stir hot soup with a metal spoon and the handle soon gets hot. A wooden spoon stays cool. Thermal energy travels through the metal much faster: metal is a good **conductor**, and wood is an **insulator** (a bad conductor).

| Good conductors | Bad conductors (insulators) |
|---|---|
| Metals: copper, aluminium, iron, steel | Wood, plastic, glass, rubber, cloth, wool |
| | Liquids such as water (most liquids) |
| | Gases, especially still air |

**Real-life examples:**

- Pans are made of metal, so energy reaches the food quickly. Their handles are plastic or wood, so you do not burn your hand.
- A metal bench feels colder than a wooden one on a cold morning, even though both are at the same temperature. The metal conducts energy away from your hand faster.
- Woolly jumpers and duvets trap **air**, a very good insulator.

## Experiment: comparing conductors

![Rods of copper, aluminium, iron and glass sticking out from a tank of hot water. Each rod has a small piece of wax at its far end. The wax on the copper rod melts first and the wax on the glass rod last](/images/physics/2-3-1-rods.svg)

1. Take rods of different materials, all the **same length and thickness**.
2. Stick a small bead of **wax** (or a drawing pin held by wax) at the end of each rod.
3. Put the other ends in **hot water** at the same time.
4. Time how long it takes for each piece of wax to melt.
5. The wax melts **first** on the **best conductor**.

**Typical result:** copper first, then aluminium, then iron, then glass (which may not melt it at all).

> To make it a fair test, keep the rods the same size and put them in the hot water at the same time and to the same depth.

### Another experiment: paper on a wood and brass rod

Wrap a sheet of paper tightly round a rod that is half wood and half brass, then pass it quickly over a flame. The paper over the **wood** scorches, but the paper over the **brass** does not. The brass conducts the energy away from the paper so fast that it does not get hot enough to burn.

## Extended and O Level: how conduction works

> **Extended and O Level only.** IGCSE Core students can skip from here to Common mistakes.

![Two ways energy is conducted in a metal: vibrating atoms in the lattice pass energy to their neighbours, and fast free electrons carry energy quickly through the metal](/images/physics/2-3-1-electrons.svg)

### In all solids: lattice vibrations

1. The particles at the hot end gain energy and **vibrate more**.
2. They bump into their neighbours and make them vibrate more too.
3. This passes the energy along the **lattice**, particle by particle, to the cold end.

This is slow, so non-metals like glass and wood are poor conductors.

### In metals: free electrons as well

Metals also have **free (delocalised) electrons** that can move through the whole metal.

1. At the hot end, the free electrons gain kinetic energy and move **faster**.
2. They travel quickly through the metal and collide with particles further along, passing on energy.
3. This is much faster than lattice vibrations alone.

That is why **metals are the best thermal conductors**.

## Extended only: liquids, gases and in-between solids

> **Extended only.** IGCSE Core and O Level students can skip from here to Common mistakes.

### Why gases and most liquids conduct badly

| | Why conduction is poor |
|---|---|
| Gases | Particles are **far apart**, so they collide with each other far less often. Energy is passed on very slowly |
| Most liquids | Particles are close, but not in a fixed lattice, and there are no free electrons. Energy passes slowly |

### Solids in between

Some solids are better than insulators but worse than metals. Examples include **glass**, **concrete** and **brick**. They conduct only by lattice vibrations (no free electrons), but their particles are closely packed, so they conduct better than wood or air.

## Common mistakes

- Saying insulators "stop" energy. They only **slow** it down.
- Saying cold travels into your hand from a metal bench. Energy travels **out of** your hand into the metal.
- Saying particles move along the rod. In conduction, the particles stay in place and pass the **energy** along.

## Exam tips

- For the rod experiment, mention: same length, same thickness, same starting time, and the first wax to melt shows the best conductor.
- For "why are metals good conductors", mention **free electrons** as well as vibrations.`,
  "2.3.2": `## What you need to know

- That **convection** is an important way thermal energy moves through **liquids and gases**.
- How to explain convection using **density** changes.
- Experiments that show convection.

## Key words

| Word | Meaning |
|---|---|
| Convection | Thermal energy carried by a moving liquid or gas (a fluid) |
| Fluid | A liquid or a gas: anything that can flow |
| Convection current | The circular flow of a fluid caused by heating at one place |
| Density | Mass per unit volume (topic 1.4) |

## What convection is

In **conduction**, energy passes through a material that stays still. In **convection**, the liquid or gas itself **moves**, carrying the energy with it.

Convection only happens in **liquids and gases** (fluids), because their particles can move around. It cannot happen in solids.

## How convection works: density

![A beaker of water heated at one bottom corner. A purple crystal at the bottom shows the coloured water rising above the flame, moving across the top, sinking on the far side and flowing back along the bottom](/images/physics/2-3-2-beaker.svg)

1. The fluid near the heater gets **hot**.
2. Its particles move faster and spread out, so it **expands**.
3. Its **density decreases** (same mass, bigger volume).
4. The less dense, warmer fluid **rises**, like a cork floating up in water.
5. Cooler, **denser** fluid **sinks** to take its place.
6. This cooler fluid is then heated, and the cycle repeats.

This circular flow is called a **convection current**.

## Experiment: convection in water

1. Fill a beaker with cold water and let it settle.
2. Carefully drop a small **crystal of potassium manganate(VII)** down a tube so it sits at the bottom, at one side.
3. Gently heat the water just under the crystal with a small flame.
4. Watch the purple colour: it **rises** above the flame, moves across the top, **sinks** on the far side and flows back along the bottom.

> Heat only a small area, and gently, so you can see the current clearly.

## Experiment: convection in air

1. Hold a lit candle or a glowing splint near the top of a hot radiator (or above a lit candle in a box with two chimneys).
2. The smoke is carried **upwards** by the rising warm air.
3. In the chimney box, smoke drawn in at one chimney comes out of the other, showing air flowing in a current.

## Real-life examples

| Example | How convection is used |
|---|---|
| Room heater | Placed **low down** near the floor. Warm air rises and spreads across the room; cool air sinks and flows back to the heater |
| Air conditioner | Fitted **high up**. Cold air sinks and spreads through the room |
| Kettle | The heating element is at the **bottom**, so heated water rises and the whole kettle is heated by convection currents |
| Freezer compartment | At the **top** of an old-style fridge. Cold air sinks and cools the food below |
| Sea breeze | Land heats up faster than the sea in the day. Warm air rises over the land, and cooler air from the sea flows in to replace it |
| Hot-air balloon | Heated air inside is less dense than the air outside, so the balloon rises |

## Common mistakes

- Saying "heat rises". It is the **warm fluid** that rises, because it is less dense.
- Saying convection happens in solids. Particles in a solid cannot move around, so there is no convection.
- Saying the particles get bigger. The fluid expands because the particles move **further apart**.

## Exam tips

- For any convection explanation, use the chain: **heated, expands, less dense, rises; cooler, denser fluid sinks to replace it**.
- If asked where to put a heater or a cooler, think about which way the air must move: heaters low, coolers high.`,
  "2.3.3": `## What you need to know

- That **thermal radiation** is **infrared** radiation, and that **all objects** give it out.
- That radiation needs **no medium**: it can travel through a vacuum, such as space.
- How **colour** (black or white) and **texture** (dull or shiny) affect how well a surface **emits**, **absorbs** and **reflects** infrared.
- Extended and O Level: experiments to compare emitters and absorbers, and how **surface temperature** and **surface area** affect the rate of emission.
- Extended only: why an object stays at a **constant temperature**, and how the balance of radiation controls the **Earth's temperature**.

## Key words

| Word | Meaning |
|---|---|
| Thermal radiation | Energy carried by infrared waves |
| Infrared (IR) | A type of electromagnetic wave just beyond red light, which we feel as warmth |
| Medium | A material (solid, liquid or gas) for something to travel through |
| Emit | Give out |
| Absorb | Take in |
| Reflect | Bounce off |

## What thermal radiation is

Stand in sunshine and you feel warm, even though the Sun is 150 million km away across empty space. The energy reaches you as **infrared radiation**: an electromagnetic wave, like light, that we cannot see.

1. **All objects** emit infrared radiation, even cold ones. Hotter objects emit more.
2. Infrared needs **no medium**. It can travel through a **vacuum**, which is how the Sun's energy reaches the Earth. Conduction and convection cannot cross a vacuum.
3. When infrared is absorbed by an object, the object warms up.

> A thermal imaging camera "sees" the infrared from warm bodies. That is how rescue teams find people in the dark.

## Colour and texture

| Surface | Emits infrared | Absorbs infrared | Reflects infrared |
|---|---|---|---|
| **Dull black** | Best | Best | Worst |
| **Shiny white or silver** | Worst | Worst | Best |

A good **emitter** is also a good **absorber**. A good **reflector** is a bad absorber and a bad emitter.

**Real-life examples:**

- Houses in hot countries like Saudi Arabia are often painted **white**, to reflect the Sun's infrared and stay cooler.
- **Solar water panels** are painted **dull black** to absorb as much infrared as possible.
- Emergency blankets for runners are **shiny silver**: they reflect body heat back and emit very little.
- Cooling fins at the back of an old fridge are painted **black** to emit energy well.
- A black car gets much hotter in the sun than a white one.

## Extended and O Level: experiments and rate of emission

> **Extended and O Level only.** IGCSE Core students can skip from here to Common mistakes.

### Experiment: good and bad emitters (Leslie's cube)

![A Leslie's cube full of hot water with four faces: dull black, shiny black, dull white and shiny silver. An infrared detector placed the same distance from each face gives the highest reading for the dull black face](/images/physics/2-3-3-leslie.svg)

1. Fill a metal **Leslie's cube** with **hot water**. Its four sides have different surfaces: dull black, shiny black, dull white and shiny silver.
2. All four sides are at the **same temperature**.
3. Put an **infrared detector** (or a thermometer with a blackened bulb) the **same distance** from each face in turn.
4. Record the reading for each face.

**Result:** the **dull black** face gives the highest reading: it is the **best emitter**. The **shiny silver** face gives the lowest: it is the **worst emitter**.

### Experiment: good and bad absorbers

![Two metal plates the same distance from an electric heater. The back of each plate has a drawing pin stuck on with wax. The dull black plate's pin falls off first; the shiny plate's pin falls off later](/images/physics/2-3-3-absorbers.svg)

1. Set up two metal plates the **same distance** either side of a radiant heater. One plate is **dull black** on the side facing the heater; the other is **shiny silver**.
2. Stick a drawing pin to the back of each plate with a small bead of wax.
3. Switch on the heater and time how long each pin takes to fall.

**Result:** the pin on the **dull black** plate falls first. The dull black surface is the **better absorber**.

> For fairness: same distance from the heater, same plate size and same amount of wax.

### What affects the rate of emission

An object emits infrared **faster** when:

| Factor | Faster emission when... | Example |
|---|---|---|
| Surface temperature | It is **hotter** | A hot cup of tea emits more infrared than a warm one |
| Surface area | It has a **bigger** surface area | Radiators and cooling fins have large surfaces; an elephant's large ears help it lose energy |

## Extended only: energy balance and the Earth

> **Extended only.** IGCSE Core and O Level students can skip from here to Common mistakes.

### Staying at a constant temperature

An object stays at a **constant temperature** when it **transfers energy away at the same rate** as it **receives energy**.

| If the object... | Its temperature... |
|---|---|
| Receives energy faster than it loses it | **Rises** |
| Receives energy at the same rate as it loses it | Stays **constant** |
| Receives energy slower than it loses it | **Falls** |

As a hot object cools, it emits less (its temperature is lower), until the rates balance.

### The Earth's temperature

The Earth's temperature is controlled by a **balance** between:

1. **Incoming radiation** from the Sun, absorbed by the Earth's surface and atmosphere.
2. **Radiation emitted** from the Earth's surface back out into space (mostly infrared).

If these rates are equal, the Earth's average temperature stays steady. If more energy is absorbed than is emitted, the Earth warms up. Gases such as carbon dioxide in the atmosphere absorb some of the infrared emitted by the surface, so adding more of them makes the Earth warmer.

> At night, the ground emits infrared but receives none from the Sun, so it cools. Cloudy nights are warmer, because the clouds absorb and send back some of the infrared.

## Common mistakes

- Saying only hot objects emit radiation. **All** objects do; hotter ones emit more.
- Saying radiation needs air to travel. It needs **no** medium.
- Mixing up emitting and reflecting. Shiny silver is the best **reflector** and the worst **emitter**.
- Saying black objects "attract" heat. They **absorb** infrared better.

## Exam tips

- Learn the pairs: dull black is the best emitter and absorber; shiny silver is the best reflector.
- For experiment questions, always give the **fair test**: same distance, same temperature, same size.
- Thermal radiation is the only one of the three transfers that works through a vacuum. Questions on the Sun and space are always about radiation.`,
  "2.3.4": `## What you need to know

- How conduction, convection and radiation explain everyday things, including **heating a pan** on a cooker and **heating a room** by convection.
- Extended only: harder examples where **more than one** transfer matters: a **fire** burning wood or coal, and a **car radiator**.
- O Level only: how an **infrared thermometer** works, and how **thermal insulation** keeps drinks hot (vacuum flask) and buildings warm.

## Key words

| Word | Meaning |
|---|---|
| Conduction | Energy passed through a material from particle to particle |
| Convection | Energy carried by a moving liquid or gas |
| Radiation | Energy carried by infrared waves; needs no medium |
| Thermal insulation | Material or design that slows down energy transfer |

## The three transfers: a quick summary

| Transfer | Happens in | Needs a medium? | Key idea |
|---|---|---|---|
| Conduction | Mainly solids, especially metals | Yes | Particles pass energy to neighbours |
| Convection | Liquids and gases | Yes | Warm fluid rises, cool fluid sinks |
| Radiation | Anything, including a vacuum | No | Infrared waves |

## Heating a pan on a cooker

![A pan of water on a gas flame: conduction through the metal base, convection currents in the water, radiation from the flame and the pan, and a plastic handle that stays cool](/images/physics/2-3-4-pan.svg)

1. **Conduction:** the hot flame (or hot plate) heats the metal base. Energy is conducted quickly through the metal to the food or water inside. Metal is used because it is a good conductor.
2. **Convection:** water at the bottom is heated, expands, becomes less dense and rises. Cooler water sinks to be heated. Convection currents heat all the water.
3. **Radiation:** some energy is lost from the flame and the hot sides of the pan as infrared.
4. **The handle** is made of plastic or wood, which are insulators, so it stays cool enough to hold.

> A lid keeps more energy in: it stops warm water vapour carrying energy away by convection and evaporation.

## Heating a room by convection

![A room with a heater on one wall near the floor. Warm air rises above the heater, spreads across the ceiling, cools, sinks on the far side and flows back along the floor to the heater](/images/physics/2-3-4-room.svg)

1. Air next to the heater is warmed. It expands and becomes **less dense**.
2. The warm air **rises** to the ceiling and spreads across the room.
3. It cools, becomes **denser**, and **sinks** on the far side.
4. It flows back along the floor to the heater and is warmed again.

That is why heaters are put **near the floor**. A heater fixed near the ceiling would just warm a layer of air at the top.

## Extended only: fires and car radiators

> **Extended only.** IGCSE Core and O Level students can skip this section.

### A fire burning wood or coal

| Transfer | What it does |
|---|---|
| Radiation | The glowing fire emits lots of infrared. This is what warms your face and hands when you sit in front of it |
| Convection | Hot air and smoke rise up the chimney. This carries a lot of energy away, so open fires waste much of their energy. Cool air is drawn in at the bottom, bringing oxygen that keeps the fire burning |
| Conduction | The hearth and the bricks round the fire are heated by conduction, and then slowly give out energy later |

### A car radiator

![A car engine cooling system: water pumped through the hot engine and then through the radiator, where thin metal fins pass energy to air blown through them by the fan](/images/physics/2-3-4-radiator.svg)

1. **Conduction:** the hot engine block heats the water flowing through channels around it.
2. **Convection** (forced, by a pump): the hot water is pumped to the radiator at the front of the car.
3. **Conduction:** energy passes from the water through the thin metal walls and fins of the radiator.
4. **Convection:** air flowing through the radiator (pushed by the car moving and by a fan) carries the energy away.
5. **Radiation:** a little energy is also radiated from the radiator's large surface.

> The radiator has many thin fins to give a **large surface area**, so energy is transferred to the air quickly.

## O Level only: infrared thermometers and insulation

> **O Level only.** IGCSE students can skip from here to Common mistakes.

### Infrared thermometer

An **infrared thermometer** (like the forehead thermometers used in clinics and airports) measures temperature **without touching**.

1. Every object emits infrared. Hotter objects emit **more**.
2. The thermometer has a lens that focuses the infrared from the object onto a **detector**.
3. The detector measures how much infrared arrives, and the display shows the temperature.

It is useful for very hot things (like molten metal) or things you should not touch (like a sick person or food).

### Vacuum flask: keeping drinks hot or cold

![A vacuum flask: a double-walled glass bottle with a vacuum between the walls, silvered surfaces, an insulating stopper and a protective case](/images/physics/2-3-4-flask.svg)

| Part | Which transfer it reduces | How |
|---|---|---|
| **Vacuum** between the double glass walls | Conduction and convection | There are no particles in a vacuum to pass energy on or to move |
| **Silvered** (shiny) walls | Radiation | Shiny surfaces are poor emitters, and reflect infrared back to the drink |
| **Stopper** made of plastic or cork | Conduction, convection and evaporation | It is an insulator, and stops warm air and vapour escaping from the top |
| Plastic **case** and supports | Conduction | Insulators protect the fragile glass and touch it only at a few points |

The same flask keeps cold drinks cold, because it slows energy transfer **in** as well as out.

### Reducing heat loss from buildings

| Method | How it reduces energy loss |
|---|---|
| Loft insulation (fibreglass, wool) | Traps air, a poor conductor. Trapped air cannot form convection currents |
| Cavity wall insulation | Foam fills the gap between two walls, stopping convection currents in the gap |
| Double glazing | Two panes of glass with a gap of air or vacuum between them reduce conduction |
| Draught excluders | Stop warm air escaping (convection) under doors and around windows |
| Carpets and curtains | Trap air and reduce conduction and convection |
| Shiny foil behind radiators | Reflects infrared back into the room |

## Common mistakes

- Saying a vacuum flask stops all energy transfer. It only **slows** it down; the drink still cools in the end.
- Saying insulators work because they are "thick". They work mainly because they **trap air**.
- Giving only one transfer for a fire or a radiator. These examples need **more than one**.

## Exam tips

- Name the transfer **and** explain it: "the vacuum stops conduction and convection between the walls **because** there are no particles there".
- For room heating, say the heater is **low** and explain the convection current in full.
- In "how is energy transferred" questions, check whether the energy goes through a solid (conduction), a fluid that moves (convection), or space or air by waves (radiation).`,
  "3.1": `## What you need to know

- That waves transfer **energy** without transferring **matter**.
- The words used to describe a wave: **wavefront**, **wavelength**, **frequency**, **crest**, **trough**, **amplitude** and **wave speed**.
- How to use **v = f × λ**.
- The difference between **transverse** and **longitudinal** waves, with examples.
- That waves can be **reflected**, **refracted** and **diffracted**, and how a **ripple tank** shows this.
- Extended and O Level: how **wavelength** and **gap size** affect diffraction.

## Key words

| Word | Meaning |
|---|---|
| Wave | A way of transferring energy without transferring matter |
| Wavefront | A line joining points on a wave that are in step, such as along one crest |
| Wavelength (λ) | The distance between two neighbouring crests (or any two matching points), in metres |
| Frequency (f) | The number of waves passing a point each second, in hertz (Hz) |
| Amplitude | The biggest distance a point moves from its rest position |
| Crest (peak) | A top of a transverse wave |
| Trough | A bottom of a transverse wave |
| Wave speed (v) | How fast the wave travels, in m/s |

## Waves carry energy, not matter

Drop a stone in a pond. Ripples spread out, but a leaf floating on the water just **bobs up and down**: it does not travel with the ripples. The wave carries **energy** across the pond, but the **water itself stays where it is**.

You can see waves on:

- A **rope** shaken up and down at one end.
- A long **spring** (a slinky) pushed and pulled.
- **Water** in a pond, the sea or a ripple tank.

## Describing a wave

![A transverse wave drawn as a curve, with the wavelength marked from crest to crest, the amplitude marked from the rest line to a crest, and a crest and a trough labelled](/images/physics/3-1-transverse.svg)

1. The **wavelength** is from one crest to the next crest (or trough to trough).
2. The **amplitude** is from the rest position (the middle line) to the top of a crest. It is **not** from crest to trough.
3. The **frequency** is how many waves pass a point each second. 1 hertz (Hz) = 1 wave per second.
4. A **wavefront** is a line along a crest. Seen from above, ripples on a pond are circles of wavefronts.

## The wave equation

> **wave speed = frequency × wavelength**, or **v = f × λ**

| Symbol | Means | Unit |
|---|---|---|
| v | wave speed | m/s |
| f | frequency | hertz (Hz) |
| λ (lambda) | wavelength | m |

**Problem:** Water waves have a frequency of 2.0 Hz and a wavelength of 1.5 m. Find their speed.

1. v = f × λ = 2.0 × 1.5.
2. v = 3.0 m/s.

**Answer:** 3.0 m/s

**Problem:** A sound wave travels at 340 m/s. Its frequency is 170 Hz. Find its wavelength.

1. λ = v ÷ f = 340 ÷ 170.
2. λ = 2.0 m.

**Answer:** 2.0 m

> Change kHz to Hz (× 1000) and MHz to Hz (× 1 000 000) before using v = fλ.

## Transverse and longitudinal waves

| | Transverse | Longitudinal |
|---|---|---|
| Direction of vibration | At **right angles** to the direction the wave travels | **Along** (parallel to) the direction the wave travels |
| How to make one on a spring | Move the end from side to side | Push and pull the end back and forth |
| Examples | Light and all electromagnetic waves, water waves, seismic S-waves | Sound, seismic P-waves |

![A longitudinal wave on a spring: coils bunched together in some places and spread out in others, with arrows showing the coils vibrating back and forth along the direction the wave travels](/images/physics/3-1-longitudinal.svg)

## Reflection, refraction and diffraction

All waves can do these three things:

| What happens | When | Example |
|---|---|---|
| **Reflection** | The wave bounces off a surface | An echo; light in a mirror |
| **Refraction** | The wave changes **speed** (and usually direction) when it goes into a different material | Water waves slow down in shallow water; light bends going into glass |
| **Diffraction** | The wave **spreads out** after going through a gap or past an edge | You can hear people talking round a corner |

### The ripple tank

A **ripple tank** is a shallow glass tray of water. A vibrating bar makes straight waves, and a light above shows them as bright and dark lines on the floor below.

1. **Reflection:** put a flat metal barrier in the water. The waves bounce off it at the same angle they hit it.
2. **Refraction:** put a glass sheet in the tank to make one area **shallower**. The waves **slow down** in the shallow water, their wavelength gets **shorter**, and they change direction if they hit the boundary at an angle.
3. **Diffraction through a gap:** put two barriers in with a gap between them. The waves spread out on the other side.
4. **Diffraction at an edge:** put a single barrier in. The waves curve round its edge.

> When waves refract, the **frequency does not change**. The speed and the wavelength change together.

## Extended and O Level: how much do waves diffract?

> **Extended and O Level only.** IGCSE Core students can skip from here to Common mistakes.

![Two ripple tank diagrams: straight waves passing through a narrow gap about one wavelength wide spread out into semicircles; waves passing through a wide gap mostly carry straight on, spreading only a little at the edges](/images/physics/3-1-diffraction.svg)

| Gap size compared with the wavelength | How much the waves spread out |
|---|---|
| Gap about the **same size** as the wavelength | **A lot**: the waves spread out into almost semicircles |
| Gap **much bigger** than the wavelength | **Very little**: the waves mostly go straight through |

1. For the most diffraction, the gap should be about the same size as the wavelength.
2. **Longer** wavelengths diffract **more**, both through gaps and round **edges**.

**Real-life examples:**

- **Sound** has wavelengths of about a metre, similar to doorways. So sound diffracts round doors and you can hear people in the next room.
- **Light** has tiny wavelengths (less than a thousandth of a millimetre). So light hardly diffracts through a doorway, and you cannot see round the corner.
- **Long-wave radio** signals diffract round hills, so they can be received in valleys where short-wave signals cannot reach.

## Common mistakes

- Measuring amplitude from crest to trough. It is from the **middle** (rest position) to a crest.
- Saying the water moves along with the wave. Only the **energy** travels.
- Mixing up transverse and longitudinal. Sound is **longitudinal**.
- Forgetting to change kHz or MHz into Hz.

## Exam tips

- Learn v = fλ and practise rearranging it: f = v ÷ λ and λ = v ÷ f.
- For ripple tank diagrams, keep the **wavelength the same** after reflection and diffraction, but **shorter** after refraction into shallow water.
- For diffraction, say "the gap is similar in size to the wavelength, so there is more diffraction".`,
  "3.2.1": `## What you need to know

- What the **normal**, the **angle of incidence** and the **angle of reflection** are.
- The **law of reflection**: angle of incidence = angle of reflection.
- What the **image in a plane mirror** is like: same size, same distance behind the mirror, and virtual.
- Extended and O Level: how to **construct** (draw) the image in a plane mirror and use reflection in calculations.

## Key words

| Word | Meaning |
|---|---|
| Plane mirror | A flat mirror |
| Incident ray | The ray of light going towards the mirror |
| Reflected ray | The ray of light coming away from the mirror |
| Normal | A line drawn at 90° to the mirror where the ray hits it |
| Angle of incidence (i) | The angle between the incident ray and the normal |
| Angle of reflection (r) | The angle between the reflected ray and the normal |
| Virtual image | An image that light only seems to come from. It cannot be put on a screen |

## The law of reflection

![A ray of light hitting a plane mirror: the normal drawn at 90 degrees to the mirror, the angle of incidence between the incoming ray and the normal, and an equal angle of reflection on the other side](/images/physics/3-2-1-reflection.svg)

> **angle of incidence = angle of reflection** (i = r)

Both angles are measured from the **normal**, not from the mirror.

**Problem:** A ray hits a mirror at 30° to the mirror surface. What is the angle of reflection?

1. The angle to the mirror is 30°, so the angle to the normal is 90° − 30° = 60°.
2. Angle of incidence = 60°.
3. Angle of reflection = angle of incidence = 60°.

**Answer:** 60° (measured from the normal)

### Experiment: checking the law of reflection

1. Stand a plane mirror upright on a sheet of paper and draw a line along its back.
2. Draw a **normal** at 90° to the mirror line.
3. Shine a thin ray from a **ray box** along the paper so it hits the mirror where the normal meets it.
4. Mark the incident ray and the reflected ray with crosses, then join them up with a ruler.
5. Measure the angle of incidence and the angle of reflection with a protractor.
6. Repeat for several angles. Each time, the two angles are equal.

## The image in a plane mirror

When you look in a mirror, you see an **image** of yourself. It is:

| Property | The image is... |
|---|---|
| Size | The **same size** as the object |
| Distance | The **same distance behind** the mirror as the object is in front |
| Type | **Virtual**: no light really goes behind the mirror, so it cannot be put on a screen |
| Way up | Upright (the same way up) |
| Left and right | Laterally inverted (left and right are swapped) |

**Real-life example:** the word AMBULANCE is written backwards on the front of ambulances. In a driver's mirror, the reflection swaps it back, so the driver can read it.

## Extended and O Level: drawing the image

> **Extended and O Level only.** IGCSE Core students can skip from here to Common mistakes.

![A ray diagram for a plane mirror: an object 3 cm in front of the mirror, its image 3 cm behind, two rays from the object reflecting into the eye, and dashed lines tracing those rays back to the image](/images/physics/3-2-1-image.svg)

1. Draw the object and the mirror.
2. Mark the image point the **same distance behind** the mirror, on a line at 90° to it.
3. Draw two straight lines from the image point to the eye. The parts **behind** the mirror are **dashed** (no real light goes there).
4. Where each line meets the mirror, draw a solid ray from the object to that point. These are the real rays.
5. Check with a protractor: for each ray, the angle of incidence equals the angle of reflection.

**Problem:** You stand 2.0 m in front of a plane mirror. How far are you from your image? You then walk 0.5 m towards the mirror. How far are you from your image now?

1. The image is 2.0 m behind the mirror, so you are 2.0 + 2.0 = 4.0 m from your image.
2. After walking: you are 1.5 m from the mirror, and the image is 1.5 m behind it.
3. Distance = 1.5 + 1.5 = 3.0 m.

**Answer:** 4.0 m, then 3.0 m

## Common mistakes

- Measuring angles from the mirror instead of from the **normal**.
- Drawing the image closer to the mirror than the object.
- Drawing the construction lines behind the mirror as solid. They must be **dashed**.
- Forgetting the arrows on rays.

## Exam tips

- Use a ruler and a sharp pencil. Mark angles clearly with arcs.
- Learn the image properties: same size, same distance, virtual, upright, laterally inverted.`,
  "3.2.2": `## What you need to know

- What the **normal**, the **angle of incidence** and the **angle of refraction** are.
- How light bends when it goes **into** and **out of** a transparent block, and the experiment to show it.
- What the **critical angle** is, and what **total internal reflection** is, with examples.
- Extended and O Level: **refractive index**, **n = sin i ÷ sin r**, **n = 1 ÷ sin c**, and **optical fibres**.

## Key words

| Word | Meaning |
|---|---|
| Refraction | Light changing direction when it goes from one material into another, because its speed changes |
| Angle of refraction (r) | The angle between the refracted ray and the normal |
| Optically denser | A material where light travels more slowly, such as glass compared with air |
| Critical angle (c) | The angle of incidence inside the denser material at which the angle of refraction is 90° |
| Total internal reflection | All the light reflects back inside the denser material, because the angle of incidence is bigger than the critical angle |
| Refractive index (n) | A number that shows how much a material slows light and bends it |

## How light refracts

Light travels more **slowly** in glass and water than in air. When light crosses a boundary at an angle, the change of speed makes it change **direction**.

| Light going... | It bends... | Example |
|---|---|---|
| From air **into** glass or water (speeds down) | **Towards** the normal | A ray entering a glass block |
| From glass or water **into** air (speeds up) | **Away from** the normal | A ray leaving a glass block |
| Along the normal (at 90° to the surface) | Not at all: it goes straight through | |

### Experiment: refraction through a glass block

![A ray of light entering a rectangular glass block: it bends towards the normal as it goes in, and away from the normal as it comes out, leaving parallel to the ray that went in](/images/physics/3-2-2-block.svg)

1. Put a rectangular glass block on paper and draw round it.
2. Shine a thin ray from a ray box at the block at an angle.
3. Mark the ray going in and the ray coming out with crosses.
4. Remove the block. Join the points to show the path through the block.
5. Draw the **normals** where the ray enters and leaves.
6. Measure the angle of incidence and the angle of refraction.
7. Repeat with blocks of other shapes, such as a semicircular block or a triangular prism.

> With a rectangular block, the ray that comes out is **parallel** to the ray that went in, but shifted to one side.

**Real-life examples:**

- A swimming pool looks **shallower** than it really is.
- A straw in a glass of water looks **bent** where it enters the water.

## Critical angle and total internal reflection

When light goes from glass **into air**, it bends **away from** the normal. Make the angle inside the glass bigger and bigger:

![A semicircular glass block with three rays. At a small angle the ray refracts out and a little reflects. At the critical angle the ray comes out along the flat surface. At a bigger angle all the light reflects back inside the block](/images/physics/3-2-2-tir.svg)

| Angle of incidence inside the glass | What happens |
|---|---|
| **Less** than the critical angle | Most light refracts out into the air; a little reflects back inside (internal reflection) |
| **Equal** to the critical angle | The refracted ray goes along the surface (angle of refraction = 90°) |
| **More** than the critical angle | **All** the light reflects back inside: **total internal reflection** |

For glass, the critical angle is about **42°**. For water it is about **49°**.

**Total internal reflection only happens when:**

1. Light is going from a **denser** material to a less dense one (such as glass to air).
2. The angle of incidence is **bigger than the critical angle**.

**Real-life examples:**

- **Optical fibres** carry light signals for the internet and phone calls.
- **Endoscopes** let doctors see inside the body through a thin bundle of fibres.
- **Prisms in binoculars** and periscopes reflect light more clearly than mirrors.
- **Diamonds sparkle** because light is totally internally reflected many times inside them.

## Extended and O Level: refractive index and optical fibres

> **Extended and O Level only.** IGCSE Core students can skip from here to Common mistakes.

### Refractive index

> **n = sin i ÷ sin r**

where i is the angle in air and r is the angle in the material.

IGCSE Extended also defines the refractive index as the ratio of the **speeds** of light: n = speed of light in air (or a vacuum) ÷ speed of light in the material. Glass has n = 1.5, so light travels 1.5 times slower in glass: 3.0 × 10⁸ ÷ 1.5 = 2.0 × 10⁸ m/s.

**Problem:** A ray enters glass with an angle of incidence of 40°. The angle of refraction is 25.4°. Find the refractive index.

1. n = sin i ÷ sin r = sin 40° ÷ sin 25.4°.
2. n = 0.643 ÷ 0.429.
3. n = 1.50.

**Answer:** 1.50

### Critical angle and refractive index

> **n = 1 ÷ sin c**, so **sin c = 1 ÷ n**

**Problem:** Glass has a refractive index of 1.5. Find its critical angle.

1. sin c = 1 ÷ 1.5 = 0.667.
2. c = sin⁻¹ 0.667 = 41.8°.

**Answer:** 41.8°

**Problem:** Water has a refractive index of 1.33. Find its critical angle.

1. sin c = 1 ÷ 1.33 = 0.752.
2. c = sin⁻¹ 0.752 = 48.8°.

**Answer:** 48.8°

> A **bigger** refractive index gives a **smaller** critical angle. Diamond (n = 2.4) has a critical angle of only about 25°, which is why it sparkles so much.

### Optical fibres

![An optical fibre: a thin glass core with light zigzagging along it by total internal reflection at each side](/images/physics/3-2-2-fibre.svg)

1. An optical fibre is a very thin strand of high-quality glass.
2. Light enters one end and hits the side of the fibre at an angle **bigger than the critical angle**.
3. It is **totally internally reflected**, again and again, all the way along, even round gentle bends.

**Uses in telecommunications (phone calls, internet, cable TV):**

| Advantage of optical fibres over copper cables |
|---|
| Carry much **more data** at the same time |
| Signals lose less energy, so they travel **further** before they need boosting |
| Not affected by electrical interference |
| Lighter and thinner |
| Harder to tap into, so more secure |

## Common mistakes

- Measuring angles from the surface instead of from the **normal**.
- Saying light bends away from the normal going **into** glass. It bends **towards** the normal going in.
- Saying total internal reflection happens going from air into glass. It only happens going from the **denser** material out.
- Forgetting to set the calculator to **degrees**.

## Exam tips

- Learn the two conditions for total internal reflection word for word.
- In ray diagrams, draw the normal as a dashed line at 90° to the surface.
- For n = sin i ÷ sin r, make sure i is the angle in **air**.`,
  "3.2.3": `## What you need to know

- What **converging** and **diverging** lenses do to a parallel beam of light.
- What the **focal length**, **principal axis** and **principal focus** are.
- How to draw a **ray diagram** for a **real image** made by a converging lens.
- How to describe an image: **enlarged, same size or diminished**; **upright or inverted**; **real or virtual**.
- What a **virtual image** is.
- Extended and O Level: ray diagrams for a **virtual image**, the **magnifying glass**, and how lenses **correct short and long sight**.
- O Level only: **linear magnification**.

## Key words

| Word | Meaning |
|---|---|
| Converging lens | A lens that is thicker in the middle. It bends light rays together |
| Diverging lens | A lens that is thinner in the middle. It spreads light rays apart |
| Principal axis | The line through the centre of the lens at 90° to it |
| Principal focus (focal point, F) | The point where rays parallel to the principal axis meet (or seem to come from) after passing through the lens |
| Focal length (f) | The distance from the centre of the lens to the principal focus |
| Real image | An image where light rays really meet. It can be put on a screen |
| Virtual image | An image where rays only seem to come from. It cannot be put on a screen |

## Converging and diverging lenses

![Two lenses: a converging lens bringing parallel rays together at the principal focus, and a diverging lens spreading parallel rays out so they seem to come from a principal focus in front of it](/images/physics/3-2-3-lenses.svg)

| | Converging lens | Diverging lens |
|---|---|---|
| Shape | Thicker in the middle | Thinner in the middle |
| What it does to parallel rays | Brings them together at the principal focus | Spreads them out, so they seem to come from the principal focus |
| Uses | Cameras, the eye, magnifying glasses, projectors | Correcting short sight, door peepholes |

A **fatter** (more curved) lens has a **shorter** focal length: it bends light more.

## Ray diagrams for a converging lens

Use two easy rays from the **top** of the object:

1. A ray **parallel** to the principal axis. After the lens, it goes **through the principal focus F** on the other side.
2. A ray through the **centre of the lens**. It goes **straight on** without bending.
3. Where the two rays meet is the **top of the image**. Draw the image from the axis up (or down) to that point.

![A ray diagram for a converging lens: an object 15 cm from the lens, which has a focal length of 5 cm. Two rays meet on the other side to form a real, inverted, diminished image 7.5 cm from the lens](/images/physics/3-2-3-real-image.svg)

**Problem:** An object is 15 cm from a converging lens of focal length 5 cm. Describe the image.

1. Draw the two rays as above. They meet 7.5 cm from the lens on the other side.
2. The image is **upside down**, so it is **inverted**.
3. It is **smaller** than the object, so it is **diminished**.
4. Light rays really meet there, so it is **real** and can be put on a screen.

**Answer:** real, inverted and diminished, 7.5 cm from the lens

| Object distance | Image | Used in |
|---|---|---|
| More than 2f | Real, inverted, diminished | Camera, the eye |
| Exactly 2f | Real, inverted, same size | Photocopier at 100% |
| Between f and 2f | Real, inverted, enlarged | Projector |
| Less than f | Virtual, upright, enlarged | Magnifying glass |

### Virtual images

If rays come out of a lens **spreading apart**, they never meet. But your eye traces them **back** to a point where they **seem** to come from. That point is a **virtual image**. You can see it by looking through the lens, but you cannot put it on a screen.

## Extended and O Level: virtual images, magnifying glasses and eyesight

> **Extended and O Level only.** IGCSE Core students can skip from here to Common mistakes.

### The magnifying glass

When the object is **closer to the lens than the principal focus** (less than f), the rays come out spreading apart. Trace them back with dashed lines to find the image.

![A magnifying glass ray diagram: an object 5 cm from a converging lens with a focal length of 10 cm. The two rays spread out after the lens, and dashed lines traced backwards meet at a larger, upright, virtual image on the same side as the object](/images/physics/3-2-3-magnifier.svg)

1. Draw the parallel ray: after the lens it goes through F on the far side.
2. Draw the ray through the centre: it goes straight on.
3. These two rays **spread apart** after the lens. Extend them **backwards** with **dashed** lines.
4. Where the dashed lines meet is the image: **virtual, upright and enlarged**, on the **same side** of the lens as the object.

### Correcting eyesight

![Short sight: rays from a distant object focus in front of the retina. A diverging lens in front of the eye spreads the rays a little so they focus on the retina. Long sight: rays from a near object would focus behind the retina; a converging lens brings them to focus on it](/images/physics/3-2-3-eye.svg)

| Problem | What goes wrong | Corrected with |
|---|---|---|
| **Short sight** (cannot see far things clearly) | The eye focuses light from distant objects **in front of** the retina | A **diverging** lens |
| **Long sight** (cannot see near things clearly) | The eye focuses light from near objects **behind** the retina | A **converging** lens |

1. A diverging lens spreads the rays a little before they enter the eye, so the eye's lens brings them together further back, **on** the retina.
2. A converging lens bends the rays together a little before they enter the eye, so they focus sooner, **on** the retina.

## O Level only: linear magnification

> **O Level only.** IGCSE students can skip from here to Common mistakes.

> **linear magnification = image length ÷ object length**

It has no unit. Bigger than 1 means the image is enlarged; less than 1 means it is diminished.

**Problem:** An object 4.0 cm tall makes an image 2.0 cm tall. Find the linear magnification.

1. Magnification = 2.0 ÷ 4.0.
2. Magnification = 0.50.

**Answer:** 0.50 (the image is half the size of the object)

**Problem:** A magnifying glass makes a 1.5 cm insect look 4.5 cm long. Find the magnification.

1. Magnification = 4.5 ÷ 1.5 = 3.0.

**Answer:** 3.0

## Common mistakes

- Drawing the ray through the centre of the lens as bending. It goes **straight through**.
- Calling every image made by a lens "real". When the object is closer than F, the image is **virtual**.
- Drawing virtual rays as solid lines. Lines traced backwards must be **dashed**.
- Mixing up the corrections: **diverging** for **short** sight, **converging** for **long** sight.

## Exam tips

- Always use a ruler, and draw the principal axis and both F points first.
- Describe images with all three words: size (enlarged, same size or diminished), way up (upright or inverted) and type (real or virtual).
- Real images are always inverted; virtual images from a single lens are always upright.`,
  "3.2.4": `## What you need to know

- How a glass **prism** splits white light into a **spectrum** of colours: **dispersion**.
- The seven traditional colours in order of **frequency** and of **wavelength**.
- Extended only: what **monochromatic** light is.

## Key words

| Word | Meaning |
|---|---|
| White light | Light made of all the colours mixed together, such as sunlight |
| Prism | A triangular block of glass |
| Dispersion | White light splitting into its colours, because each colour refracts by a slightly different amount |
| Spectrum | The band of colours from red to violet |
| Monochromatic | Light of a single frequency (one colour) |

## Dispersion by a prism

![A ray of white light entering a triangular glass prism. It refracts at both faces and spreads out into a spectrum: red bends least and is at the top; violet bends most and is at the bottom](/images/physics/3-2-4-prism.svg)

1. White light is a mixture of all the colours.
2. When it enters the glass prism, it slows down and refracts.
3. Each colour travels at a slightly different speed in glass, so each one bends by a **different amount**.
4. **Violet bends the most**, and **red bends the least**.
5. The colours spread out further as they leave the prism, making a **spectrum**.

**Real-life example:** a **rainbow**. Raindrops act like tiny prisms. Sunlight is refracted and dispersed as it goes in and out of each drop, so the colours separate.

## The seven colours

| Colour | Wavelength | Frequency | How much it bends in a prism |
|---|---|---|---|
| Red | **Longest** | **Lowest** | Least |
| Orange | | | |
| Yellow | | | |
| Green | | | |
| Blue | | | |
| Indigo | | | |
| Violet | **Shortest** | **Highest** | Most |

> A way to remember the order from red to violet: **R**ichard **O**f **Y**ork **G**ave **B**attle **I**n **V**ain (ROYGBIV).

From red to violet, the **wavelength decreases** and the **frequency increases**.

## Extended only: monochromatic light

> **Extended only.** IGCSE Core and O Level students can skip from here to Common mistakes.

Light of **one single frequency** is called **monochromatic** ("mono" means one, "chromatic" means colour).

1. White light is **not** monochromatic: it has many frequencies.
2. Light from a **laser** is very close to monochromatic.
3. If monochromatic light goes through a prism, it bends but does **not** split up, because there is only one colour to bend.

## Common mistakes

- Saying red bends the most. **Violet** bends the most.
- Saying the prism adds colour to the light. The colours were already in the white light; the prism only separates them.
- Getting the order of frequency backwards. Red has the **lowest** frequency and the **longest** wavelength.

## Exam tips

- Learn ROYGBIV and which end has the higher frequency (violet).
- In a prism diagram, bend the ray at **both** faces, and spread the colours more as they leave.`,
  "3.3": `## What you need to know

- The main regions of the **electromagnetic spectrum** in order of **frequency** and of **wavelength**.
- That all electromagnetic waves travel at the **same high speed in a vacuum**.
- Typical **uses** of each region, and the **harmful effects** of too much exposure.
- IGCSE only: how **satellites** use microwaves.
- Extended and O Level: the speed of electromagnetic waves, **3.0 × 10⁸ m/s**.
- Extended only: how **mobile phones**, **Bluetooth** and **optical fibres** carry signals, and the difference between **digital** and **analogue** signals.

## Key words

| Word | Meaning |
|---|---|
| Electromagnetic (EM) wave | A transverse wave that can travel through a vacuum, such as light, radio or X-rays |
| Electromagnetic spectrum | The whole family of EM waves, in order of frequency or wavelength |
| Vacuum | Completely empty space, with no particles |
| Ionising | Able to knock electrons out of atoms, which can damage cells |

## The electromagnetic spectrum

![The electromagnetic spectrum as a long bar: radio waves, microwaves, infrared, visible light, ultraviolet, X-rays and gamma rays. An arrow shows frequency increasing from radio to gamma, and another shows wavelength increasing from gamma to radio](/images/physics/3-3-spectrum.svg)

| Region | Wavelength | Frequency |
|---|---|---|
| Radio waves | **Longest** (metres to kilometres) | **Lowest** |
| Microwaves | | |
| Infrared | | |
| Visible light | | |
| Ultraviolet | | |
| X-rays | | |
| Gamma rays | **Shortest** (smaller than an atom) | **Highest** |

> A way to remember the order: **R**abbits **M**ate **I**n **V**ery **U**nusual e**X**pensive **G**ardens (Radio, Microwaves, Infrared, Visible, Ultraviolet, X-rays, Gamma).

All electromagnetic waves:

1. Are **transverse** waves.
2. Can travel through a **vacuum**.
3. Travel at the **same speed** in a vacuum: the speed of light.

## Uses of each region

| Region | Typical uses |
|---|---|
| Radio waves | Radio and television broadcasting, astronomy (radio telescopes), RFID tags (contactless cards, shop security tags) |
| Microwaves | Satellite television, mobile phones, microwave ovens |
| Infrared | Electric grills and toasters, TV remote controls, intruder alarms, thermal imaging, optical fibres |
| Visible light | Seeing, photography, lighting |
| Ultraviolet | Security marking (invisible ink that glows under UV), detecting fake bank notes, sterilising water |
| X-rays | Medical scanning (seeing broken bones), airport security scanners |
| Gamma rays | Sterilising food and medical equipment, detecting and treating cancer |

> O Level also lists **X-rays** and **gamma rays** for **detecting cracks in metal**, and **X-rays** for **killing cancer cells**.

## Harmful effects of too much exposure

| Region | Harmful effect |
|---|---|
| Microwaves | Internal heating of body cells (and soft tissue) |
| Infrared | Skin burns |
| Ultraviolet | Damage to surface cells and eyes, which can lead to **skin cancer** and eye conditions such as cataracts |
| X-rays and gamma rays | **Mutation** or damage to cells in the body, which can lead to cancer |

> The **higher the frequency**, the more energy the radiation carries, and the more dangerous it is. Ultraviolet, X-rays and gamma rays are **ionising**.

**Real-life examples of staying safe:**

- **Sunscreen** and sunglasses block ultraviolet.
- Radiographers stand behind a **lead screen** when taking X-rays.
- Microwave ovens have a **metal mesh** in the door to keep the microwaves in.

## IGCSE only: satellites

> **IGCSE only (Core and Extended).** O Level students can skip this section.

Communication with satellites is mainly by **microwaves**, because they pass easily through the atmosphere.

| Type of satellite | Used for |
|---|---|
| **Low orbit** satellites (close to Earth, moving across the sky) | Some satellite phones |
| **Geostationary** satellites (high up, staying above the same point on Earth) | Some satellite phones, and direct broadcast satellite TV |

A geostationary satellite takes exactly **24 hours** to orbit, the same time as the Earth takes to spin. So it always stays above the same place, and a satellite dish can point at it without moving.

## Extended and O Level: the speed of electromagnetic waves

> **Extended and O Level only.** IGCSE Core students can skip from here to Common mistakes.

> Electromagnetic waves travel at **3.0 × 10⁸ m/s** in a vacuum, and at **approximately the same speed in air**.

That is 300 000 km every second: light could go round the Earth more than 7 times in one second.

**Problem:** A mobile phone uses microwaves with a frequency of 2.4 GHz. Find their wavelength.

1. Change GHz to Hz: 2.4 GHz = 2.4 × 10⁹ Hz.
2. λ = v ÷ f = (3.0 × 10⁸) ÷ (2.4 × 10⁹).
3. λ = 0.125 m (12.5 cm).

**Answer:** 0.125 m

**Problem:** A radio station broadcasts at 100 MHz. Find the wavelength.

1. 100 MHz = 1.0 × 10⁸ Hz.
2. λ = (3.0 × 10⁸) ÷ (1.0 × 10⁸) = 3.0 m.

**Answer:** 3.0 m

## Extended only: communication and digital signals

> **Extended only.** IGCSE Core and O Level students can skip this section.

### How each system sends signals

| System | Wave used | Why |
|---|---|---|
| Mobile phones and wireless internet (wifi) | Microwaves | They can pass through some walls, and need only a **short aerial** to send and receive |
| Bluetooth | Radio waves | They pass through walls, but are **weakened** by them, so the range is short |
| Cable TV and high-speed broadband | Visible light or infrared in **optical fibres** | Glass is transparent to visible light and some infrared. These short wavelengths can carry data at a very **high rate** |

> O Level lists Bluetooth under **microwaves**. In an exam, give the answer your own syllabus uses.

### Digital and analogue signals

![Two signals against time: an analogue signal that varies smoothly and can take any value, and a digital signal that switches between only two values, on and off](/images/physics/3-3-signals.svg)

| | Analogue signal | Digital signal |
|---|---|---|
| Values | Can take **any** value, varying smoothly | Only **two** values: on and off (1 and 0) |
| Example | The sound wave from your voice | Data in a computer or phone |

**Sound** can be sent either way. A microphone gives an **analogue** signal; it can be changed into a **digital** signal (a stream of 1s and 0s) to send.

**Benefits of digital signals:**

1. A **higher rate** of data transmission: much more information per second.
2. A **greater range**. Every signal picks up noise and gets weaker as it travels. A digital signal can be **regenerated** accurately (cleaned up and boosted) at points along the way, because it only needs to tell 1s from 0s. An analogue signal cannot be cleaned up, so the noise is boosted too.

## Common mistakes

- Getting the order wrong. Learn it from radio (lowest frequency) to gamma (highest frequency).
- Saying different EM waves travel at different speeds in a vacuum. They all travel at the **same** speed.
- Saying microwaves cause cancer. Too much microwave radiation causes **heating**; it is UV, X-rays and gamma rays that can cause cancer.
- Forgetting to change MHz or GHz into Hz.

## Exam tips

- When asked for a use, give a **specific** one: "sterilising medical equipment", not just "medicine".
- When asked for a danger, link it to the right region: UV and skin cancer, X-rays and gamma rays and cell mutation.
- Remember: as frequency goes up, wavelength goes down, because the speed stays the same (v = fλ).`,
  "3.4": `## What you need to know

- That sound is made by **vibrating** objects, and that sound waves are **longitudinal**.
- The range of human hearing: **20 Hz to 20 000 Hz**.
- That sound needs a **medium** (a solid, liquid or gas) and cannot travel through a vacuum.
- The speed of sound in air, about **330 to 350 m/s**, and how to **measure** it.
- How **amplitude** affects **loudness**, and **frequency** affects **pitch**.
- That an **echo** is reflected sound, and that **ultrasound** is sound above 20 kHz.
- Extended and O Level: **compressions** and **rarefactions**, the speed of sound in solids, liquids and gases, and **uses of ultrasound**, including working out depths by **sonar**.
- O Level only: **timbre** (sound quality) shown by oscilloscope traces.

## Key words

| Word | Meaning |
|---|---|
| Vibration | Moving quickly back and forth |
| Medium | A material that sound can travel through: a solid, liquid or gas |
| Pitch | How high or low a sound is |
| Loudness | How loud or quiet a sound is |
| Echo | A reflected sound wave |
| Ultrasound | Sound with a frequency above 20 000 Hz (20 kHz), too high for humans to hear |
| Compression | A region where the particles are squashed close together |
| Rarefaction | A region where the particles are spread out |

## How sound is made and travels

All sounds come from something **vibrating**: a guitar string, a loudspeaker cone, your vocal cords.

1. The vibrating object pushes and pulls on the air particles next to it.
2. These particles push and pull on their neighbours, and so on.
3. The vibration travels through the air as a **longitudinal** wave: the particles vibrate **back and forth** along the direction the sound travels.
4. When the wave reaches your ear, it makes your eardrum vibrate, and you hear the sound.

### Sound needs a medium

![An electric bell ringing inside a glass jar on a vacuum pump. As the air is pumped out, the sound gets quieter and quieter, though you can still see the hammer hitting the bell](/images/physics/3-4-bell-jar.svg)

1. An electric bell rings inside a sealed glass jar. You can hear it.
2. A vacuum pump slowly removes the air from the jar.
3. The sound gets **quieter and quieter**, even though you can still **see** the hammer hitting the bell.
4. With almost no air left, you hear almost nothing.

This shows that sound needs a **medium** to travel through and **cannot travel through a vacuum**. Light can, which is why you still see the bell.

> In space there is no air, so astronauts cannot talk to each other directly. They use radios, which send electromagnetic waves.

## Hearing range

Humans can hear frequencies from about **20 Hz to 20 000 Hz** (20 kHz).

1. Below 20 Hz is too low to hear (elephants use these low sounds).
2. Above 20 000 Hz is **ultrasound**: too high for us to hear. Dogs and bats can hear some ultrasound.
3. The upper limit falls as people get older.

## Loudness and pitch

![Oscilloscope traces of sound waves: a loud sound has a bigger amplitude than a quiet sound; a high-pitched sound has more waves on the screen (higher frequency) than a low-pitched sound](/images/physics/3-4-traces.svg)

| Change | What you hear |
|---|---|
| Bigger **amplitude** | **Louder** sound |
| Smaller amplitude | Quieter sound |
| Higher **frequency** | **Higher pitch** |
| Lower frequency | Lower pitch |

**Real-life examples:** pluck a guitar string harder and it is louder (bigger amplitude). Press the string against a fret to make it shorter, and it vibrates faster, giving a higher note (higher frequency).

## The speed of sound

Sound travels at about **330 to 350 m/s** in air. That is much slower than light (3 × 10⁸ m/s). This is why you see lightning before you hear thunder, and see a firework burst before you hear the bang.

### Experiment: measuring the speed of sound in air

1. Two students stand a long, measured distance apart on a field, for example **500 m**, measured with a trundle wheel.
2. One student bangs two blocks of wood together (or fires a starting pistol) above their head.
3. The other student starts a stopwatch when they **see** the blocks hit, and stops it when they **hear** the bang.
4. Light arrives almost instantly, so the time measured is how long the sound took.
5. Speed = distance ÷ time.
6. Repeat several times and take an **average**, to reduce the effect of reaction time.

**Problem:** The students are 500 m apart. The average time is 1.5 s. Find the speed of sound.

1. Speed = 500 ÷ 1.5.
2. Speed = 333 m/s (to 3 s.f.).

**Answer:** 333 m/s

## Echoes

An **echo** is a **reflected sound wave**. Hard, flat surfaces like walls and cliffs reflect sound well. Soft materials like curtains absorb it.

**Problem:** A student stands 85 m from a tall wall and claps. The echo comes back 0.50 s later. Find the speed of sound.

1. The sound goes **to** the wall and **back**: distance = 2 × 85 = 170 m.
2. Speed = 170 ÷ 0.50 = 340 m/s.

**Answer:** 340 m/s

> With echoes, always **double** the distance to the wall. The sound makes a return trip.

## Extended and O Level: compressions, speed in materials and ultrasound

> **Extended and O Level only.** IGCSE Core students can skip from here to Common mistakes.

### Compressions and rarefactions

![Air particles in a sound wave: bunched together at compressions and spread apart at rarefactions, with one wavelength marked from one compression to the next](/images/physics/3-4-compressions.svg)

| Region | What the particles are doing | Pressure |
|---|---|---|
| **Compression** | Squashed close together | Higher than normal |
| **Rarefaction** | Spread further apart | Lower than normal |

One wavelength is the distance from one compression to the next.

### Speed of sound in different materials

| Material | Typical speed of sound |
|---|---|
| Air (gas) | About 340 m/s |
| Water (liquid) | About 1500 m/s |
| Steel (solid) | About 5000 m/s |

Sound generally travels **fastest in solids**, slower in **liquids** and **slowest in gases**. The particles in solids are close together and strongly linked, so they pass on vibrations quickly.

**Real-life example:** put your ear to a long metal railing while a friend taps the far end. You hear the tap twice: first through the metal, then a moment later through the air.

### Uses of ultrasound

| Use | How it works |
|---|---|
| **Medical scanning** (including scanning unborn babies) | Ultrasound pulses reflect from boundaries between soft tissues. The echoes build up a picture. It is safe, unlike X-rays |
| **Non-destructive testing** | Ultrasound sent into metal reflects from hidden cracks, so faults are found without cutting the metal open |
| **Sonar** | Ships send ultrasound pulses down and time the echoes from the seabed or from shoals of fish |
| **Cleaning** (O Level) | Ultrasound vibrations shake dirt off delicate objects such as jewellery |

### Sonar: working out a depth

![A ship sending an ultrasound pulse down to the seabed and receiving the echo. The pulse travels down and back, so the depth is half the total distance](/images/physics/3-4-sonar.svg)

> **depth = (speed × time) ÷ 2**

**Problem:** A ship sends an ultrasound pulse to the seabed. The echo returns after 0.40 s. Sound travels at 1500 m/s in sea water. How deep is the sea?

1. Total distance travelled = speed × time = 1500 × 0.40 = 600 m.
2. The pulse went down **and back**, so depth = 600 ÷ 2 = 300 m.

**Answer:** 300 m

## O Level only: timbre

> **O Level only.** IGCSE students can skip from here to Common mistakes.

**Timbre** (said "tam-ber") is the **quality** of a sound. It is why a piano and a guitar playing the **same note** at the **same loudness** still sound different.

1. On an oscilloscope, both notes have the **same frequency** (same number of waves on the screen) and the **same amplitude**.
2. But the **shape** of the wave is different. A tuning fork gives a smooth, simple wave; a piano or a violin gives a more complicated shape.
3. The different shapes come from extra, higher frequencies mixed in with the main note.

## Common mistakes

- Saying sound is transverse. Sound is **longitudinal**.
- Forgetting to halve (or double) the distance in echo and sonar questions.
- Saying sound travels through a vacuum. It needs a **medium**.
- Mixing up loudness and pitch: **amplitude** sets loudness, **frequency** sets pitch.

## Exam tips

- Learn the numbers: 20 Hz to 20 000 Hz for hearing, 330 to 350 m/s in air, ultrasound above 20 kHz.
- In the speed of sound experiment, say how you would make it accurate: large distance, repeat and average, measured with a trundle wheel.
- For oscilloscope traces, count the waves on the screen to compare frequency, and compare the heights to compare amplitude.`,
};

export function getPhysicsNotes(topic: string): string | undefined {
  return PHYSICS_NOTES[topic];
}
