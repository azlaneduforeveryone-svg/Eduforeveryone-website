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
  "4.1": `## What you need to know

- The forces between magnetic **poles**, and between magnets and **magnetic materials**.
- What **induced magnetism** is.
- The difference between **temporary** magnets (soft iron) and **permanent** magnets (steel).
- The difference between **magnetic** and **non-magnetic** materials.
- What a **magnetic field** is, the field pattern round a **bar magnet**, and how to **plot** it with a compass or iron filings.
- Uses of **permanent magnets** and **electromagnets**.
- Extended and O Level: how the **spacing of field lines** shows the strength of the field.
- Extended only: that magnetic forces come from **interactions between magnetic fields**.

## Key words

| Word | Meaning |
|---|---|
| Pole | The end of a magnet, where the force is strongest: north (N) or south (S) |
| Magnetic material | A material that is attracted to a magnet and can be magnetised: iron, steel, nickel, cobalt |
| Induced magnetism | Magnetism caused in a magnetic material when it is placed near a magnet |
| Temporary magnet | Loses its magnetism easily when the magnet is taken away (soft iron) |
| Permanent magnet | Keeps its magnetism (steel) |
| Magnetic field | A region where a magnetic pole feels a force |
| Field line | A line showing the direction of the force on a north pole |

## Magnetic poles and forces

Every magnet has a **north pole** and a **south pole**.

| Poles | Force |
|---|---|
| N and N, or S and S (like poles) | **Repel** (push apart) |
| N and S (unlike poles) | **Attract** (pull together) |
| Either pole and an unmagnetised magnetic material (like an iron nail) | **Attract** |

![Pairs of magnets: two north poles pushing apart, two south poles pushing apart, a north and a south pole pulling together, and a magnet attracting an iron nail which becomes an induced magnet](/images/physics/4-1-poles.svg)

> The only sure test for a magnet is **repulsion**. Both a magnet and a plain piece of iron are attracted to a magnet, but only a magnet can be **repelled** by one.

## Magnetic and non-magnetic materials

| Magnetic materials | Non-magnetic materials |
|---|---|
| Iron, steel, nickel, cobalt | Copper, aluminium, brass, gold, wood, plastic, glass |

> Not all metals are magnetic. A drinks can made of aluminium is not attracted to a magnet; a steel can is.

## Induced magnetism

Hold an iron nail near a magnet and the nail becomes a **magnet** itself. This is **induced magnetism**.

1. The end of the nail nearest the magnet's N pole becomes an **S pole**. That is why it is attracted.
2. The nail can now pick up another nail, and that one another: a chain of nails.
3. Take the magnet away and the soft iron nails lose their magnetism and fall apart.

## Temporary and permanent magnets

| | Soft iron | Steel |
|---|---|---|
| Magnetised | Easily | Less easily |
| Keeps its magnetism? | No: a **temporary** magnet | Yes: a **permanent** magnet |
| Used for | Electromagnet cores, transformer cores | Permanent magnets: fridge magnets, compasses, loudspeakers |

## Magnetic fields

A **magnetic field** is a region where a magnetic pole feels a force.

We draw the field with **field lines**:

1. The direction of the field at a point is the direction of the **force on a north pole** placed there.
2. So field lines go **from N to S** outside the magnet.
3. Field lines never cross.

![The magnetic field of a bar magnet: curved field lines leave the north pole and loop round to the south pole, with arrows pointing from N to S. Lines are close together near the poles and further apart away from them. A small plotting compass on one line points along it](/images/physics/4-1-bar-field.svg)

### Experiment: plotting the field with a compass

1. Put a bar magnet on a sheet of paper and draw round it.
2. Put a small **plotting compass** near the N pole. Mark a dot at the end its needle points to.
3. Move the compass so its tail is at the dot. Mark a new dot at its tip.
4. Keep going until you reach the S pole. Join the dots: this is one field line. Add an arrow from N towards S.
5. Repeat from different starting points.

### Experiment: iron filings

Put a sheet of paper over the magnet and sprinkle **iron filings** on it. Tap the paper gently. The filings line up along the field lines and show the **pattern** quickly. But they do **not** show the **direction**; use a compass for that.

## Uses of magnets

| Permanent magnets | Electromagnets |
|---|---|
| Fridge door seals and fridge magnets | Scrapyard cranes that lift and drop cars (switch off to let go) |
| Compasses | Electric bells and relays |
| Loudspeakers and microphones | MRI scanners in hospitals |
| Electric motors and generators | Magnetic door locks |

An **electromagnet** is a coil of wire, usually round a soft iron core. It is magnetic only when a current flows, so it can be **switched on and off**.

## Extended and O Level: field strength from field lines

> **Extended and O Level only.** IGCSE Core students can skip from here to Common mistakes.

The **spacing** of field lines shows how **strong** the field is:

| Field lines | Field |
|---|---|
| Close together | **Strong** (near the poles) |
| Far apart | **Weak** (away from the magnet) |

## Extended only: why magnets push and pull

> **Extended only.** IGCSE Core and O Level students can skip this section.

Magnetic forces come from **interactions between magnetic fields**. When two magnets are near each other, their fields combine. Each magnet sits in the field of the other, and that field pushes or pulls on its poles. That is why the force can act across empty space, without the magnets touching.

## Common mistakes

- Saying all metals are magnetic. Only iron, steel, nickel and cobalt (from your list) are.
- Drawing field lines from S to N. Outside the magnet, they go **from N to S**.
- Saying attraction proves something is a magnet. Only **repulsion** does.
- Mixing up soft iron and steel: soft iron is **temporary**, steel is **permanent**.

## Exam tips

- Draw field lines with a sharp pencil, with arrows, not touching or crossing, closer together near the poles.
- For induced magnetism, say which pole is induced: the near end becomes the **opposite** pole.`,
  "4.2.1": `## What you need to know

- That there are **positive** and **negative** charges, and that **like charges repel** and **unlike charges attract**.
- Simple experiments to show **charging by friction**, and how to **detect** charge.
- That charging by friction moves only **negative charge** (electrons).
- How to tell **conductors** from **insulators**, and the **electron model** that explains the difference.
- Extended and O Level: the **coulomb**, **electric fields** and their **field patterns**.

## Key words

| Word | Meaning |
|---|---|
| Charge | A property of particles that makes them push or pull on each other. Electrons are negative; protons are positive |
| Electron | A tiny negative particle outside the nucleus of an atom. Electrons can move from one object to another |
| Electrostatic charge | Charge that builds up on an object and stays there (static) |
| Conductor | A material that lets charge (electrons) flow through it easily |
| Insulator | A material that does not let charge flow through it easily |
| Electric field | A region where a charge feels a force |

## Two kinds of charge

| Charges | Force |
|---|---|
| Positive and positive, or negative and negative (like charges) | **Repel** |
| Positive and negative (unlike charges) | **Attract** |

## Charging by friction

![A polythene rod rubbed with a cloth: electrons move from the cloth to the rod, so the rod becomes negative and the cloth becomes positive](/images/physics/4-2-1-rubbing.svg)

1. Rub a **polythene** rod with a cloth. **Electrons** move from the cloth onto the rod.
2. The rod gains electrons, so it becomes **negatively** charged.
3. The cloth loses electrons, so it is left **positively** charged.
4. Rub an **acetate** rod with a cloth and electrons move the other way: the rod becomes **positive**.

> Only **electrons** (negative charge) move when solids are charged by friction. Positive charges stay where they are, in the nuclei of the atoms. An object becomes positive by **losing** electrons, never by gaining positive charge.

### Experiments to show and detect charge

1. **Repel and attract:** hang a charged polythene rod on a thread so it can turn. Bring another charged polythene rod near: it **repels**. Bring a charged acetate rod near: it **attracts**.
2. **Picking up paper:** a charged comb or rod picks up small bits of paper.
3. **Bending water:** a charged rod held near a thin stream of tap water makes the stream bend towards it.
4. **Gold-leaf electroscope:** touch the cap with a charged rod. The thin gold leaf rises, because the leaf and its metal support get the same charge and **repel**.

**Real-life examples:**

- A balloon rubbed on your hair sticks to the wall.
- You get a small shock from a car door or a metal handle after walking on a carpet.
- Dust sticks to a TV screen.

## Conductors and insulators

| Conductors | Insulators |
|---|---|
| Metals: copper, silver, aluminium | Plastic, rubber, glass, dry wood |
| Graphite (carbon) | Air (dry) |

### The electron model

1. In a **metal**, some electrons are **free**: they are not tied to one atom and can move through the whole metal. So charge can flow, and metals are **conductors**.
2. In an **insulator**, all the electrons are held tightly by their atoms. There are no free electrons, so charge cannot flow.

> A plastic rod can be charged by rubbing because the charge cannot flow away. A metal rod held in your hand cannot: the charge flows straight through it and through you to the ground.

### Experiment: conductor or insulator?

1. Build a circuit with a cell, a lamp and two crocodile clips with a gap between them.
2. Clip the material to be tested across the gap.
3. If the lamp **lights**, the material is a **conductor**. If it stays off, it is an **insulator**.

## Extended and O Level: the coulomb and electric fields

> **Extended and O Level only.** IGCSE Core students can skip from here to Common mistakes.

### The unit of charge

Charge is measured in **coulombs (C)**. One electron has a tiny charge, so 1 C is the charge of about 6 million million million electrons.

### Electric fields

An **electric field** is a region where an electric charge feels a force.

1. The **direction** of the field at a point is the direction of the force on a **positive** charge placed there.
2. So field lines go **away from positive** charges and **towards negative** charges.

![Electric field patterns: lines going straight out from a positive point charge, lines going straight out from a charged conducting sphere, and parallel evenly spaced lines going from a positive plate to a negative plate](/images/physics/4-2-1-fields.svg)

| Arrangement | Field pattern |
|---|---|
| Positive **point charge** | Straight lines pointing **outwards** in all directions (inwards for a negative charge) |
| Charged **conducting sphere** | Straight lines going out from the surface, at 90° to it, like a point charge at the centre |
| Two oppositely charged **parallel plates** | Evenly spaced **parallel** lines from the positive plate to the negative plate (a uniform field) |

## Common mistakes

- Saying positive charges move during charging by friction. Only **electrons** move.
- Saying insulators have no electrons. They have electrons, but none of them are **free** to move.
- Drawing electric field lines from negative to positive. They go from **positive to negative**.

## Exam tips

- To explain charging by friction, always say which way the **electrons** move and which object gains or loses them.
- Learn the definition: an electric field is a region where a charge experiences a force.`,
  "4.2.2": `## What you need to know

- That an electric **current** is a **flow of charge**.
- How to use **ammeters** (analogue and digital) with different ranges.
- That current in metals is a flow of **free electrons**.
- The difference between **direct current (d.c.)** and **alternating current (a.c.)**.
- Extended and O Level: how to use **I = Q ÷ t**, and the difference between **conventional current** and **electron flow**.

## Key words

| Word | Meaning |
|---|---|
| Current (I) | The rate of flow of charge. Measured in amperes (A) |
| Ampere (amp, A) | The unit of current |
| Ammeter | An instrument that measures current. It is connected in series |
| Direct current (d.c.) | Current that flows in one direction only, as from a cell or battery |
| Alternating current (a.c.) | Current that keeps changing direction, as from the mains |

## Current is a flow of charge

In a complete circuit, charge flows round and round. The **current** tells you how much charge passes a point each second. A bigger current means more charge flows each second.

In **metal** wires, the charge is carried by **free electrons** moving through the metal.

> Think of water in a pipe: the current is like the amount of water passing a point each second.

## Measuring current: ammeters

![A simple circuit: a cell, a lamp and an ammeter all in one loop, so the ammeter is in series with the lamp](/images/physics/4-2-2-ammeter.svg)

1. An **ammeter** measures current in **amps (A)**. Small currents may be in **milliamps (mA)**: 1 mA = 0.001 A.
2. It is connected **in series**: you break the circuit and put the ammeter into the gap, so all the current goes through it.
3. A **digital** ammeter shows a number. An **analogue** ammeter has a needle moving over a scale.
4. Choose a **range** bigger than the current you expect. If the reading is very small, switch to a smaller range to read it more precisely.

| Analogue ammeter | Digital ammeter |
|---|---|
| Needle and scale: read where the needle points, looking straight at it | Number on a display: easy to read |
| Can show a changing current smoothly | May flicker if the current is changing |

## Direct and alternating current

![Two graphs of current against time: d.c. is a flat line, always in the same direction; a.c. goes up and down above and below zero, changing direction again and again](/images/physics/4-2-2-ac-dc.svg)

| | Direct current (d.c.) | Alternating current (a.c.) |
|---|---|---|
| Direction | Always the **same** direction | Changes direction **many times** a second |
| Source | Cells, batteries, solar cells | Mains supply, generators |
| Example | A torch, a phone running on its battery | Lights and sockets at home |

> The mains supply in Saudi Arabia, Pakistan and many other countries is a.c. In Saudi Arabia it changes direction 120 times a second (60 Hz); in Pakistan 100 times a second (50 Hz).

## Extended and O Level: I = Q ÷ t and the direction of current

> **Extended and O Level only.** IGCSE Core students can skip from here to Common mistakes.

### Current, charge and time

> **current = charge ÷ time**, or **I = Q ÷ t**

| Symbol | Means | Unit |
|---|---|---|
| I | current | amperes (A) |
| Q | charge | coulombs (C) |
| t | time | seconds (s) |

So **1 ampere is 1 coulomb per second**.

**Problem:** 30 C of charge flows through a lamp in 60 s. Find the current.

1. I = Q ÷ t = 30 ÷ 60.
2. I = 0.50 A.

**Answer:** 0.50 A

**Problem:** A current of 0.25 A flows for 2 minutes. How much charge flows?

1. Change the time to seconds: 2 minutes = 120 s.
2. Q = I × t = 0.25 × 120 = 30 C.

**Answer:** 30 C

### Conventional current and electron flow

| | Direction |
|---|---|
| **Conventional current** | From the **positive** terminal, round the circuit, to the **negative** terminal |
| **Electron flow** | From the **negative** terminal to the **positive** terminal |

Scientists chose the direction of current before they knew about electrons. They guessed positive to negative. Electrons are negative, so they actually flow the other way. In circuit diagrams, arrows for current always show **conventional current**.

## Common mistakes

- Connecting an ammeter in parallel. It must be in **series**.
- Saying current is "used up" by a lamp. The current is the **same** on both sides of the lamp; energy is transferred, not current.
- Forgetting to change minutes into seconds in I = Q ÷ t.

## Exam tips

- Learn: current is the **rate of flow of charge**.
- Know the units: A for current, C for charge, s for time.`,
  "4.2.3": `## What you need to know

- What **electromotive force (e.m.f.)** and **potential difference (p.d.)** mean, and that both are measured in **volts (V)**.
- How to use **voltmeters** (analogue and digital) with different ranges.
- Extended and O Level: how to use **E = W ÷ Q** and **V = W ÷ Q**.
- O Level only: the e.m.f. of identical cells connected **in parallel**.

## Key words

| Word | Meaning |
|---|---|
| Electromotive force (e.m.f.) | The electrical work done by a source in moving a unit charge round a complete circuit |
| Potential difference (p.d.) | The work done by a unit charge passing through a component |
| Volt (V) | The unit of e.m.f. and p.d. |
| Voltmeter | An instrument that measures p.d. It is connected in parallel |

## e.m.f.: what a source gives

A cell, a battery or a power supply pushes charge round a circuit. The **e.m.f.** tells you how much energy the source gives to each unit of charge (each coulomb) that it moves round the circuit.

**Real-life example:** a 1.5 V cell gives 1.5 joules of energy to each coulomb of charge. A 9 V battery gives 9 joules to each coulomb.

## p.d.: what a component uses

As charge passes through a component (like a lamp), it transfers energy to it. The **potential difference** across the component tells you how much energy each unit of charge transfers there.

| | e.m.f. | p.d. |
|---|---|---|
| Where | Across a **source** (cell, battery, power supply) | Across a **component** (lamp, resistor, motor) |
| Energy | **Given to** each unit of charge | **Transferred by** each unit of charge |
| Unit | volt (V) | volt (V) |

## Measuring p.d.: voltmeters

![A circuit with a cell and a lamp, and a voltmeter connected across the lamp, in parallel with it](/images/physics/4-2-3-voltmeter.svg)

1. A **voltmeter** measures p.d. in **volts (V)**.
2. It is connected **in parallel**: across the component, one lead on each side. You do not break the circuit.
3. As with ammeters, there are **analogue** and **digital** voltmeters. Choose a range bigger than the p.d. you expect, then a smaller range for a more precise reading.

> Remember: **ammeter in series, voltmeter in parallel.**

## Extended and O Level: E = W ÷ Q and V = W ÷ Q

> **Extended and O Level only.** IGCSE Core students can skip from here to Common mistakes.

> **e.m.f. = work done ÷ charge**, or **E = W ÷ Q**

> **p.d. = work done ÷ charge**, or **V = W ÷ Q**

| Symbol | Means | Unit |
|---|---|---|
| E | e.m.f. | volts (V) |
| V | p.d. | volts (V) |
| W | work done (energy transferred) | joules (J) |
| Q | charge | coulombs (C) |

So **1 volt is 1 joule per coulomb**.

**Problem:** A battery does 18 J of work moving 2.0 C of charge round a circuit. Find its e.m.f.

1. E = W ÷ Q = 18 ÷ 2.0.
2. E = 9.0 V.

**Answer:** 9.0 V

**Problem:** 3.0 C of charge passes through a lamp and transfers 36 J of energy. Find the p.d. across the lamp.

1. V = W ÷ Q = 36 ÷ 3.0.
2. V = 12 V.

**Answer:** 12 V

## O Level only: cells in parallel

> **O Level only.** IGCSE students can skip from here to Common mistakes.

When **identical** cells are connected **in parallel** (side by side, all positive terminals joined together), the combined e.m.f. is the **same as one cell**.

**Example:** two 1.5 V cells in parallel give 1.5 V, not 3.0 V. The benefit is that they last longer, because each one supplies only part of the current.

(Cells in **series** add up: see topic 4.3.2.)

## Common mistakes

- Connecting a voltmeter in series. It must go **across** (in parallel with) the component.
- Mixing up e.m.f. and p.d. e.m.f. is for the **source**; p.d. is for a **component**.
- Saying a voltmeter measures current. It measures **p.d.** in volts.

## Exam tips

- Learn the definitions carefully: e.m.f. is work done **by the source** per unit charge round a **complete circuit**; p.d. is work done per unit charge passing **through a component**.
- 1 V = 1 J/C. This helps you check your units.`,
  "4.2.4": `## What you need to know

- How to use **R = V ÷ I**.
- How to find a resistance with a **voltmeter** and an **ammeter**.
- How the resistance of a wire depends on its **length** and **thickness** (cross-sectional area).
- Extended and O Level: **current-voltage (I-V) graphs** for a resistor, a filament lamp and a diode, and **resistance ∝ length**, **∝ 1 ÷ area**.
- O Level only: **Ohm's law**.

## Key words

| Word | Meaning |
|---|---|
| Resistance (R) | How hard it is for current to flow through a component. Measured in ohms (Ω) |
| Ohm (Ω) | The unit of resistance |
| Resistor | A component with a fixed resistance |
| Cross-sectional area | The area of the end of a wire: a measure of how thick it is |
| Filament lamp | A lamp with a thin, very hot wire inside |
| Diode | A component that lets current flow in one direction only |

## Resistance

Every component resists the flow of current a little. A bigger **resistance** means a smaller current for the same p.d.

> **resistance = p.d. ÷ current**, or **R = V ÷ I**

| Symbol | Means | Unit |
|---|---|---|
| R | resistance | ohms (Ω) |
| V | potential difference | volts (V) |
| I | current | amperes (A) |

**Problem:** A p.d. of 6.0 V gives a current of 0.30 A through a resistor. Find its resistance.

1. R = V ÷ I = 6.0 ÷ 0.30.
2. R = 20 Ω.

**Answer:** 20 Ω

**Problem:** A 12 Ω resistor has a p.d. of 3.0 V across it. Find the current.

1. I = V ÷ R = 3.0 ÷ 12.
2. I = 0.25 A.

**Answer:** 0.25 A

## Experiment: measuring resistance

![A circuit to measure resistance: a power supply, an ammeter and a resistor in series, with a voltmeter connected across the resistor](/images/physics/4-2-4-circuit.svg)

1. Connect the resistor in series with an **ammeter** and a power supply (or cell).
2. Connect a **voltmeter in parallel** across the resistor.
3. Switch on. Record the p.d. (V) and the current (I).
4. Work out R = V ÷ I.
5. Change the p.d. with a variable resistor, take more readings and find the average resistance.

> Switch off between readings, so the resistor does not heat up. Heating changes the resistance.

## Resistance of a wire

| Change to the wire | Effect on resistance | Why |
|---|---|---|
| **Longer** | **Bigger** resistance | Electrons have further to go, colliding with more atoms |
| **Thicker** (bigger cross-sectional area) | **Smaller** resistance | More room for electrons to flow |

**Real-life example:** the thick cable to an electric cooker has a low resistance, so it does not get hot even with a large current.

## Extended and O Level: I-V graphs and wire calculations

> **Extended and O Level only.** IGCSE Core students can skip from here to Common mistakes.

### Current-voltage (I-V) graphs

![Three current against voltage graphs: a straight line through the origin for a fixed resistor; a curve that gets less steep for a filament lamp; and a diode with zero current for negative voltages and a steep rise in current above a small positive voltage](/images/physics/4-2-4-iv-graphs.svg)

| Component | Shape of the graph | What it means |
|---|---|---|
| **Fixed resistor** (at constant temperature) | **Straight line** through the origin | Current is proportional to p.d.: the resistance stays **constant** |
| **Filament lamp** | **Curve** that gets **less steep** | As the current rises, the filament gets **hotter** and its resistance **increases** |
| **Diode** | Almost no current one way; current rises steeply the other way above a small p.d. | Current flows in **one direction only**: very high resistance in the reverse direction |

> Metals have a bigger resistance when they are **hotter**: their atoms vibrate more, so electrons collide with them more often. That is why the lamp's graph curves.

### Length and area: the numbers

For a metal wire (at constant temperature):

1. Resistance is **directly proportional to length**: double the length, double the resistance.
2. Resistance is **inversely proportional to cross-sectional area**: double the area, half the resistance.

**Problem:** A 50 cm length of wire has a resistance of 4.0 Ω. Find the resistance of (a) 100 cm of the same wire, and (b) 50 cm of wire with twice the cross-sectional area.

1. (a) Length doubles, so resistance doubles: 2 × 4.0 = 8.0 Ω.
2. (b) Area doubles, so resistance halves: 4.0 ÷ 2 = 2.0 Ω.

**Answer:** (a) 8.0 Ω, (b) 2.0 Ω

## O Level only: Ohm's law

> **O Level only.** IGCSE students can skip from here to Common mistakes.

**Ohm's law:** the current through a metallic conductor is **directly proportional** to the p.d. across it, **provided the temperature stays constant**.

1. A fixed resistor obeys Ohm's law: its I-V graph is a straight line through the origin.
2. A filament lamp does **not**: its temperature rises, so its resistance changes.

## Common mistakes

- Writing R = I ÷ V. It is **R = V ÷ I**.
- Saying a thicker wire has a bigger resistance. Thicker means **smaller** resistance.
- Drawing the filament lamp graph curving upwards. It **flattens off**, because the resistance increases.

## Exam tips

- In the experiment, draw the ammeter in series and the voltmeter in parallel, and use the correct symbols.
- For I-V graph questions, link the shape to resistance: straight line means constant resistance, flattening curve means increasing resistance.`,
  "4.2.5": `## What you need to know

- That electric circuits **transfer energy** from a source (a cell or the mains) to components, and then to the surroundings.
- How to use **P = I × V** and **E = I × V × t**.
- What a **kilowatt-hour (kWh)** is, and how to work out the **cost** of using electrical appliances.

## Key words

| Word | Meaning |
|---|---|
| Power (P) | The energy transferred each second. Measured in watts (W) |
| Kilowatt (kW) | 1000 W |
| Kilowatt-hour (kWh) | The energy transferred by a 1 kW appliance in 1 hour. Used by electricity companies to charge for energy |

## Electric circuits transfer energy

A circuit carries energy from the **source** to the **components**, which pass it to the **surroundings**.

| Appliance | Energy from the source becomes... |
|---|---|
| Kettle, heater, iron | Internal (thermal) energy of the water or the surroundings |
| Lamp | Light, plus some wasted heating |
| Motor (fan, drill) | Kinetic energy, plus some wasted heating and sound |
| Phone charger | Chemical energy in the battery |
| Loudspeaker | Sound |

Common uses of electricity include **heating**, **lighting**, **charging batteries**, driving **motors** and running **electronic** devices.

## Electrical power

> **power = current × p.d.**, or **P = I × V**

| Symbol | Means | Unit |
|---|---|---|
| P | power | watts (W) |
| I | current | amperes (A) |
| V | p.d. | volts (V) |

**Problem:** A kettle draws a current of 10 A from a 230 V supply. Find its power.

1. P = I × V = 10 × 230.
2. P = 2300 W (2.3 kW).

**Answer:** 2300 W

**Problem:** A 60 W lamp runs on a 230 V supply. Find the current.

1. I = P ÷ V = 60 ÷ 230.
2. I = 0.26 A (to 2 s.f.).

**Answer:** 0.26 A

## Electrical energy

> **energy = current × p.d. × time**, or **E = I × V × t**

Time must be in **seconds** for the answer in joules.

**Problem:** A 12 V lamp draws 0.50 A for 1 minute. How much energy does it transfer?

1. t = 1 minute = 60 s.
2. E = I × V × t = 0.50 × 12 × 60.
3. E = 360 J.

**Answer:** 360 J

## The kilowatt-hour and paying for electricity

A joule is a tiny amount of energy. Electricity companies use a bigger unit: the **kilowatt-hour (kWh)**.

> **1 kWh** is the energy transferred by a **1 kW** appliance in **1 hour**.

> **energy (kWh) = power (kW) × time (h)**

> **cost = number of kWh × cost of 1 kWh**

**Problem:** A 2.0 kW heater is used for 3 hours. Electricity costs 20 cents per kWh. Find the cost.

1. Energy = 2.0 kW × 3 h = 6.0 kWh.
2. Cost = 6.0 × 20 = 120 cents.

**Answer:** 120 cents ($1.20)

**Problem:** A 100 W TV is on for 5 hours a day for 30 days. How many kWh does it use?

1. Change watts to kilowatts: 100 W = 0.1 kW.
2. Total time = 5 × 30 = 150 hours.
3. Energy = 0.1 × 150 = 15 kWh.

**Answer:** 15 kWh

> 1 kWh = 1000 W × 3600 s = 3 600 000 J. That is why we do not pay for electricity in joules.

## Common mistakes

- Using watts and minutes in kWh calculations. Use **kW** and **hours**.
- Using minutes in E = IVt. Use **seconds**.
- Thinking the kWh is a unit of power. It is a unit of **energy**.

## Exam tips

- Write the unit next to every number. It stops you mixing W with kW, and s with h.
- For cost questions, find the kWh first, then multiply by the price.`,
  "4.3.1": `## What you need to know

- How to draw and read **circuit diagrams**, using the standard **symbols**.
- What each component **does** in a circuit.
- Extended and O Level: the symbols and action of **diodes** and **light-emitting diodes (LEDs)**.

## Key words

| Word | Meaning |
|---|---|
| Circuit diagram | A drawing of a circuit using standard symbols and straight lines for wires |
| Component | A part of a circuit, such as a lamp, resistor or switch |
| Thermistor (NTC) | A resistor whose resistance goes **down** when it gets **hotter** |
| LDR (light-dependent resistor) | A resistor whose resistance goes **down** when **more light** falls on it |
| Relay | A switch worked by an electromagnet, so a small current can switch a big one |

## Circuit symbols

![A chart of circuit symbols: cell, battery, d.c. power supply, a.c. power supply, generator, switch, lamp, fixed resistor, variable resistor, heater, NTC thermistor, light-dependent resistor, ammeter, voltmeter, motor, bell, fuse, magnetising coil, relay, transformer, diode and light-emitting diode](/images/physics/4-3-1-symbols.svg)

## What each component does

| Component | What it does |
|---|---|
| Cell | A source of e.m.f. One long thin line (positive) and one short thick line (negative) |
| Battery | Two or more cells joined together, giving a bigger e.m.f. |
| Power supply | Gives a steady d.c. (or a.c.) e.m.f. from the mains |
| Generator | Produces an e.m.f. when it is turned |
| Switch | Opens (breaks) or closes (completes) the circuit |
| Lamp | Gives out light when current flows |
| Fixed resistor | Has a fixed resistance. Used to limit the current |
| Variable resistor | Resistance can be changed, to change the current (for example a dimmer switch) |
| Potential divider | Two resistors (or one variable resistor) that share the p.d., to give a chosen output p.d. (see topic 4.3.3) |
| Heater | Transfers energy to the surroundings by heating |
| NTC thermistor | Resistance **decreases** as **temperature increases**. Used in fire alarms and thermostats |
| Light-dependent resistor (LDR) | Resistance **decreases** as **light gets brighter**. Used in automatic street lights |
| Ammeter | Measures current. Connected in series |
| Voltmeter | Measures p.d. Connected in parallel |
| Motor | Turns electrical energy into kinetic energy |
| Bell | Rings when current flows |
| Fuse | A thin wire that melts if the current is too big, breaking the circuit |
| Magnetising coil | A coil that becomes an electromagnet when current flows |
| Relay | Uses a small current in a coil to switch on a separate circuit with a bigger current |
| Transformer | Changes the size of an alternating voltage (see topic 4.5.6) |

> In circuit diagrams, draw wires as **straight lines** with square corners, and join them with a **dot** where wires connect.

### Real-life example: thermistors and LDRs

| Condition | Thermistor resistance | LDR resistance |
|---|---|---|
| Cold | High | |
| Hot | **Low** | |
| Dark | | High |
| Bright light | | **Low** |

A memory aid: for both, more energy in (more heat or more light) means **less resistance**.

## Extended and O Level: diodes and LEDs

> **Extended and O Level only.** IGCSE Core students can skip from here to Common mistakes.

| Component | What it does |
|---|---|
| **Diode** | Lets current flow in **one direction only**: the direction of the triangle's arrow. In the other direction its resistance is very high |
| **Light-emitting diode (LED)** | A diode that **gives out light** when current flows through it the right way |

1. A diode is used to protect circuits if a battery is put in the wrong way round, and to change a.c. into d.c. (rectification).
2. LEDs are used in indicator lights, displays, torches and modern room lighting, because they waste very little energy.

> O Level also includes the **oscilloscope** as a circuit component (see topic 4.6).

## Common mistakes

- Drawing the cell the wrong way: the **long** line is **positive**.
- Saying a thermistor's resistance goes up when hot. For an NTC thermistor it goes **down**.
- Leaving gaps in wires or drawing curved wires.
- Drawing the diode symbol facing the wrong way: current flows in the direction the triangle points.

## Exam tips

- Practise drawing every symbol from memory. One wrong symbol can lose the mark for the whole diagram.
- Use a ruler for wires, and put a dot at every junction.`,
  "4.3.2": `## What you need to know

- That the **current is the same** at every point in a **series** circuit.
- How to build and use **series** and **parallel** circuits.
- How to add up the **e.m.f.** of cells in series and the **resistance** of resistors in series.
- That in **parallel**, the current from the source is **bigger** than the current in each branch.
- That two resistors in parallel have a combined resistance **less than either one** alone.
- The **advantages** of connecting lamps in **parallel** in a lighting circuit.
- Extended and O Level: the rules for **current at junctions** and **p.d.** in series and parallel, and how to **calculate** the combined resistance of two resistors in parallel.

## Key words

| Word | Meaning |
|---|---|
| Series circuit | Components joined one after another in a single loop |
| Parallel circuit | Components on separate branches, each connected across the same two points |
| Branch | One path in a parallel circuit |
| Junction | A point where wires join and the current splits or comes together |
| Combined resistance | The single resistance that would have the same effect as several resistors together |

## Series and parallel circuits

![Two circuits. Series: a battery and two lamps in one loop, with ammeters before and after the lamps all reading 0.2 A. Parallel: a battery with two lamps on separate branches, branch ammeters reading 0.3 A and 0.2 A and the main ammeter reading 0.5 A](/images/physics/4-3-2-circuits.svg)

| | Series | Parallel |
|---|---|---|
| Current | **Same** everywhere in the loop | **Splits** at junctions; the source current is bigger than each branch current |
| If one lamp breaks | **All** the lamps go out (the loop is broken) | The **others stay on** (their branches are still complete) |
| Adding more lamps | Each lamp gets **dimmer** | Each lamp stays **as bright** |

## Cells in series

The total e.m.f. of cells in series is the **sum** of their e.m.f.s (when they all face the same way).

**Example:** four 1.5 V cells in series give 4 × 1.5 = **6.0 V**.

## Resistors in series

> **R = R₁ + R₂ + ...**

**Problem:** A 6.0 Ω and a 4.0 Ω resistor are connected in series to a 6.0 V battery. Find the total resistance and the current.

1. R = 6.0 + 4.0 = 10 Ω.
2. I = V ÷ R = 6.0 ÷ 10 = 0.60 A.

**Answer:** 10 Ω and 0.60 A (the same current through both resistors)

## Resistors in parallel

Two resistors in parallel have a combined resistance that is **less than either resistor on its own**. There are now two paths for the current, so it is easier for it to flow.

## Lamps in parallel at home

House lighting circuits connect lamps in **parallel** because:

1. Each lamp gets the **full mains p.d.**, so it lights at full brightness.
2. Each lamp can be **switched on and off on its own**.
3. If one lamp **breaks**, the others **stay on**.

## Extended and O Level: the rules and calculations

> **Extended and O Level only.** IGCSE Core students can skip from here to Common mistakes.

### The rules

| Rule | In words |
|---|---|
| Current at a junction | The current **into** a junction = the current **out** of it. Charge is not lost |
| p.d. in series | The p.d.s across the components **add up** to the total p.d. of the source |
| p.d. in parallel | The p.d. across each branch is the **same** as the p.d. across the whole parallel arrangement |

**Problem:** In the series circuit above (6.0 Ω and 4.0 Ω, 0.60 A), find the p.d. across each resistor.

1. V₁ = I × R₁ = 0.60 × 6.0 = 3.6 V.
2. V₂ = I × R₂ = 0.60 × 4.0 = 2.4 V.
3. Check: 3.6 + 2.4 = 6.0 V, the battery p.d.

**Answer:** 3.6 V and 2.4 V

### Combined resistance of two resistors in parallel

> **1 ÷ R = 1 ÷ R₁ + 1 ÷ R₂**, which for two resistors gives **R = (R₁ × R₂) ÷ (R₁ + R₂)**

**Problem:** A 6.0 Ω and a 3.0 Ω resistor are in parallel across a 6.0 V battery. Find the combined resistance, the current in each branch and the total current.

1. R = (6.0 × 3.0) ÷ (6.0 + 3.0) = 18 ÷ 9.0 = 2.0 Ω.
2. Each branch has the full 6.0 V across it.
3. Current in the 6.0 Ω branch = 6.0 ÷ 6.0 = 1.0 A.
4. Current in the 3.0 Ω branch = 6.0 ÷ 3.0 = 2.0 A.
5. Total current = 1.0 + 2.0 = 3.0 A. Check: 6.0 V ÷ 2.0 Ω = 3.0 A.

**Answer:** 2.0 Ω; 1.0 A and 2.0 A; 3.0 A in total

> The combined resistance (2.0 Ω) is smaller than the smaller resistor (3.0 Ω). Use this as a quick check.

## Common mistakes

- Saying current is used up in a series circuit. It is the **same** all the way round.
- Adding parallel resistances like series ones. In parallel, the total is **smaller** than either.
- Forgetting that each parallel branch has the **full** source p.d.

## Exam tips

- Label every ammeter and voltmeter reading on the diagram as you work them out.
- Check your answer: series currents are all equal; parallel branch currents add up to the main current.`,
  "4.3.3": `## What you need to know

- That for a **constant current**, the p.d. across a component **increases** as its **resistance increases**.
- Extended and O Level: how a **potential divider** works, how to use **R₁ ÷ R₂ = V₁ ÷ V₂**, and how **thermistors** and **LDRs** are used as **sensors** in potential divider circuits.

## Key words

| Word | Meaning |
|---|---|
| Potential divider | Two resistors in series that share (divide) the p.d. of the supply |
| Output p.d. | The p.d. taken from across one of the resistors |
| Sensor | A component that responds to a change in its surroundings, such as temperature or light |

## Bigger resistance, bigger p.d.

When the **same current** flows through two components in series, the one with the **bigger resistance** has the **bigger p.d.** across it.

This follows from V = I × R: with I the same, a bigger R gives a bigger V.

**Example:** in a series circuit with a current of 0.5 A, a 2 Ω resistor has 0.5 × 2 = 1 V across it, and an 8 Ω resistor has 0.5 × 8 = 4 V across it.

## Extended and O Level: potential dividers and sensors

> **Extended and O Level only.** IGCSE Core students can skip from here to Common mistakes.

### How a potential divider works

![A potential divider: a 9.0 V supply across a 2 kilo-ohm resistor and a 1 kilo-ohm resistor in series. A voltmeter across the 1 kilo-ohm resistor reads 3.0 V and the other resistor has 6.0 V](/images/physics/4-3-3-divider.svg)

Two resistors in series **share** the supply p.d. in the **same ratio** as their resistances.

> **R₁ ÷ R₂ = V₁ ÷ V₂**

**Problem:** A 9.0 V supply is connected across a 2.0 kΩ resistor and a 1.0 kΩ resistor in series. Find the p.d. across each.

1. The resistance ratio is 2.0 : 1.0, so the p.d.s are in the ratio 2 : 1.
2. There are 3 equal parts in total, so each part is 9.0 ÷ 3 = 3.0 V.
3. V across 2.0 kΩ = 2 × 3.0 = 6.0 V.
4. V across 1.0 kΩ = 1 × 3.0 = 3.0 V.

**Answer:** 6.0 V and 3.0 V (check: 6.0 + 3.0 = 9.0 V)

### A variable potential divider

If one of the resistors is **variable** (or a single resistor has a sliding contact), you can change the output p.d. smoothly from 0 V up to the full supply p.d. This is how a volume control works.

### Sensors in potential dividers

Replace one resistor with a **thermistor** or an **LDR**. Its resistance changes with the surroundings, so the output p.d. changes too.

![Two sensor circuits. A thermistor in series with a fixed resistor, with the output taken across the fixed resistor: as it gets hotter, the output p.d. rises. An LDR in series with a fixed resistor, with the output taken across the LDR: as it gets darker, the output p.d. rises](/images/physics/4-3-3-sensors.svg)

| Sensor circuit | What happens | Use |
|---|---|---|
| Thermistor with a fixed resistor; output across the **fixed resistor** | Hotter: thermistor resistance **falls**, so it takes a **smaller** share of the p.d. The fixed resistor's p.d. **rises** | Fire alarm: switches on when hot |
| LDR with a fixed resistor; output across the **LDR** | Darker: LDR resistance **rises**, so it takes a **bigger** share. The output p.d. **rises** | Street light: switches on when dark |

**Real-life example:** an automatic street light. In daylight the LDR's resistance is low, so the output p.d. is low and the light stays off. At dusk the LDR's resistance rises, the output p.d. rises, and a relay switches the lamp on.

## Common mistakes

- Saying the bigger resistor gets the smaller p.d. In series, the **bigger** resistance gets the **bigger** share.
- Forgetting that the two p.d.s must add up to the supply p.d.
- Mixing up which component the output is taken across. Always check the diagram.

## Exam tips

- Use the ratio method: add the resistances, find what fraction each one is, and give it that fraction of the supply p.d.
- For sensor questions, go step by step: condition changes, resistance changes, share of p.d. changes, output changes.`,
  "4.4": `## What you need to know

- The dangers of **damaged insulation**, **overheating cables**, **damp conditions** and **overloading** plugs, extension leads and sockets.
- The **live**, **neutral** and **earth** wires in a mains circuit, and why switches and fuses go in the **live** wire.
- How **fuses** and **trip switches** (circuit breakers) work, and how to choose the right **fuse rating**.
- Why metal appliances must be **earthed**, or be **double insulated**.

## Key words

| Word | Meaning |
|---|---|
| Live wire | Carries the alternating p.d. from the supply. Dangerous to touch |
| Neutral wire | Completes the circuit back to the supply. Close to 0 V |
| Earth wire | A safety wire connected to the ground. It normally carries no current |
| Fuse | A thin wire that melts and breaks the circuit if the current is too big |
| Trip switch (circuit breaker) | A switch that opens automatically if the current is too big. It can be reset |
| Double insulated | An appliance with a plastic case and no exposed metal, so it needs no earth wire |
| Overloading | Taking too much current from one socket, for example by plugging in many appliances with an adaptor |

## Hazards

| Hazard | Why it is dangerous |
|---|---|
| **Damaged insulation** | Bare live wires can be touched, giving an electric shock, or can touch each other, causing a fire |
| **Overheating cables** | Too much current makes cables hot. The insulation can melt and catch fire |
| **Damp conditions** | Water conducts electricity. Wet hands or wet appliances can give a shock. That is why there are no ordinary sockets in bathrooms |
| **Overloading** plugs, extension leads and sockets | Too many appliances on one socket draw too much current, so the cables overheat and may start a fire |

## Live, neutral and earth

![The inside of a three-pin plug: the brown live wire goes to the fuse and the right-hand pin, the blue neutral wire to the left-hand pin, the green and yellow earth wire to the top pin, and a cable grip holds the cable](/images/physics/4-4-plug.svg)

| Wire | Colour (in many countries) | Job |
|---|---|---|
| **Live** | Brown | Carries the alternating p.d. from the supply |
| **Neutral** | Blue | Completes the circuit |
| **Earth** | Green and yellow stripes | Safety wire, connected to the metal case |

### Why switches and fuses go in the live wire

1. When a switch is **off**, or a fuse has **blown**, the appliance must be cut off from the **live** wire.
2. If the switch were in the neutral wire, switching off would stop the current, but the appliance would **still be connected to the live wire**. Touching a fault inside it could still give a shock.
3. So switches, fuses and circuit breakers always go in the **live** wire.

## Fuses and trip switches

1. A **fuse** contains a thin wire. If the current gets bigger than the fuse rating, the wire **heats up and melts**, breaking the circuit.
2. A **trip switch** (circuit breaker) detects a current that is too big and **switches off** automatically. It can be **reset** with a switch, instead of being replaced.

### Choosing a fuse

Common fuse ratings are **3 A, 5 A and 13 A**. Choose the fuse with a rating **just above** the normal current of the appliance.

**Problem:** A hair dryer is rated 1380 W on a 230 V supply. Which fuse should it have: 3 A, 5 A or 13 A?

1. Normal current I = P ÷ V = 1380 ÷ 230 = 6.0 A.
2. A 3 A or 5 A fuse would melt during normal use.
3. The next one up is 13 A.

**Answer:** 13 A

**Problem:** A 60 W lamp runs on 230 V. Which fuse?

1. I = 60 ÷ 230 = 0.26 A.
2. The smallest fuse above this is 3 A.

**Answer:** 3 A

> Using a fuse with too **high** a rating is dangerous: the cable could overheat before the fuse melts.

## Earthing and double insulation

![An appliance with a metal case. A fault makes the live wire touch the case. Current flows through the earth wire to the ground, which is a very low resistance path, so a large current blows the fuse](/images/physics/4-4-earthing.svg)

### Earthing

1. The metal case of an appliance (like a kettle or washing machine) is connected to the **earth wire**.
2. If a fault makes the **live wire touch the case**, a large current flows straight through the earth wire to the ground, because it has a very **low resistance**.
3. This large current **blows the fuse** (or trips the circuit breaker), cutting off the live supply.
4. The case is never left live, so nobody gets a shock.

### Double insulation

Some appliances (like hair dryers and phone chargers) have a **plastic case** and no metal parts that can be touched. They are **double insulated** and need no earth wire. They show this symbol: a square inside a square.

> A **fuse** is still needed for a double-insulated appliance. Even without an earth wire, the fuse protects the **circuit and the cables** from too much current.

## Common mistakes

- Saying a fuse protects people from shocks. A fuse protects the **wiring** from overheating; earthing plus the fuse protects people.
- Choosing a fuse much bigger than needed "to be safe". The right fuse is **just above** the normal current.
- Putting the switch in the neutral wire.

## Exam tips

- To explain earthing, use the full chain: **fault, live touches case, large current to earth, fuse melts, live cut off**.
- Show your working when choosing a fuse: work out the current with I = P ÷ V first.`,
  "4.5.1": `## What you need to know

- That an **e.m.f. is induced** in a conductor when it **moves across a magnetic field**, or when a **changing magnetic field** links with it.
- An **experiment** to show electromagnetic induction.
- The **factors** that affect the size of the induced e.m.f.
- Extended and O Level: that the induced e.m.f. (and current) **opposes the change** that causes it (**Lenz's law**).
- Extended only: the **relative directions** of force, field and induced current.

## Key words

| Word | Meaning |
|---|---|
| Electromagnetic induction | Making an e.m.f. in a conductor by moving it through a magnetic field, or by changing the field near it |
| Induced e.m.f. | The e.m.f. produced by electromagnetic induction |
| Induced current | The current that flows if the conductor is part of a complete circuit |
| Galvanometer | A very sensitive meter that shows small currents in either direction (centre-zero) |
| Cutting field lines | Moving a wire across a magnetic field, so it crosses the field lines |

## Electromagnetic induction

A motor uses electricity to make movement. **Electromagnetic induction** does the opposite: it uses **movement** and **magnetism** to make **electricity**.

An e.m.f. is **induced** in a conductor when:

1. The conductor **moves across** a magnetic field (it **cuts** the field lines), or
2. The magnetic field **linking** the conductor **changes** (for example, a magnet moves in or out of a coil).

If the conductor is part of a complete circuit, the induced e.m.f. makes a **current** flow.

> No movement and no change means **no** induced e.m.f. A magnet sitting still inside a coil induces nothing.

## Experiment: a magnet and a coil

![A bar magnet being pushed into a coil of wire connected to a centre-zero galvanometer. The needle flicks one way as the magnet goes in, back to zero while the magnet is still, and the other way as it is pulled out](/images/physics/4-5-1-magnet-coil.svg)

1. Connect a coil of wire to a sensitive **centre-zero galvanometer**.
2. Push a bar magnet **into** the coil. The needle **flicks one way**.
3. Hold the magnet **still** inside the coil. The needle reads **zero**.
4. Pull the magnet **out**. The needle flicks the **other way**.
5. Push the S pole in instead of the N pole. The directions **reverse**.

### Experiment: a wire between two magnets

Move a straight wire **up and down** between the poles of a U-shaped magnet, with the wire connected to a galvanometer. The needle moves while the wire moves, and changes direction when the wire changes direction. Moving the wire **along** the field lines (from pole to pole) gives no reading, because it does not cut them.

## What makes the induced e.m.f. bigger

| Change | Effect |
|---|---|
| Move the magnet (or the wire) **faster** | Bigger e.m.f.: the field lines are cut more quickly |
| Use a **stronger** magnet | Bigger e.m.f. |
| Use a coil with **more turns** | Bigger e.m.f.: each turn adds its own e.m.f. |

**Real-life examples:** generators in power stations, bicycle dynamos, induction hobs, the microphone in your phone.

## Extended and O Level: Lenz's law

> **Extended and O Level only.** IGCSE Core students can skip from here to Common mistakes.

**Lenz's law:** the direction of an induced e.m.f. (and current) is always such that it **opposes the change** that produces it.

1. Push the **N pole** of a magnet **into** a coil. The induced current makes the near end of the coil an **N pole**, which **repels** the magnet, opposing it going in.
2. Pull the N pole **out**. The induced current reverses, making the near end an **S pole**, which **attracts** the magnet, opposing it coming out.
3. Either way, you have to **do work** pushing or pulling against this force. That work is where the electrical energy comes from: energy is conserved.

**Demonstrating it:** connect the coil to a galvanometer and use a compass to find which end of the coil becomes N while the magnet moves in. It always matches the pole being pushed in.

## Extended only: the directions of force, field and induced current

> **Extended only.** IGCSE Core and O Level students can skip this section.

When a wire moves across a magnetic field, the **motion**, the **field** and the **induced current** are all at **right angles** to each other. You can find the direction of the induced current with the **right-hand rule** (Fleming's right-hand rule):

| Finger (right hand) | Points along |
|---|---|
| **Thumb** | The **motion** of the wire (the force moving it) |
| **First finger** | The **field** (from N to S) |
| **Second finger** | The induced **current** (conventional) |

> The right hand is for **generators** (induced current). The left hand is for **motors** (topic 4.5.4).

## Common mistakes

- Saying a still magnet in a coil induces a current. It only does while it is **moving** (or the field is **changing**).
- Saying more turns make the e.m.f. smaller. More turns make it **bigger**.
- Saying the induced current helps the magnet move. It always **opposes** the change.

## Exam tips

- List the three factors clearly: **speed** of movement, **strength** of the field, **number of turns**.
- For Lenz's law questions, name the pole made at the end of the coil and say whether it **repels** or **attracts** the magnet.`,
  "4.5.2": `## What you need to know

- How a simple **a.c. generator** works, with a **rotating coil** (and **slip rings** and **brushes**) or a **rotating magnet**.
- How to sketch and read the **e.m.f.-time graph** of a generator, and link the **position of the coil** to the peaks, troughs and zeros.

## Key words

| Word | Meaning |
|---|---|
| a.c. generator (alternator) | A machine that turns kinetic energy into electrical energy, making alternating current |
| Coil | Many turns of wire wound together |
| Slip rings | Two metal rings fixed to the coil that turn with it, so the coil stays connected to the outside circuit |
| Brushes | Carbon blocks that press against the slip rings and carry the current to the outside circuit |

## The rotating-coil generator

> **Extended and O Level only.** This whole topic is for IGCSE Extended and O Level. IGCSE Core students do not need it.

![A simple a.c. generator: a rectangular coil turning between the north and south poles of a magnet. Each end of the coil is fixed to its own slip ring, and two carbon brushes press on the rings and connect to a lamp](/images/physics/4-5-2-generator.svg)

1. A **coil** of wire is turned between the poles of a **magnet**.
2. As it turns, its sides **cut through the magnetic field lines**, so an **e.m.f. is induced** (topic 4.5.1).
3. Each side of the coil moves **up** through the field, then **down**. So the e.m.f. keeps **changing direction**: it is **alternating**.
4. Each end of the coil is joined to its own **slip ring**. The rings turn with the coil.
5. **Brushes** press against the slip rings, so the current can flow to the outside circuit without the wires getting twisted.

### The rotating-magnet generator

Instead of turning the coil, you can turn a **magnet inside a fixed coil**. The changing field induces an alternating e.m.f. in the coil. No slip rings are needed, because the coil does not move. A **bicycle dynamo** works this way: the wheel turns a small magnet inside a coil.

## The e.m.f.-time graph

![The e.m.f. of a generator against time: a wave going up to a peak, down through zero to a trough, and back. Small pictures of the coil show it horizontal (cutting the field fastest) at the peaks and troughs, and vertical (moving along the field) at the zeros](/images/physics/4-5-2-emf-graph.svg)

| Position of the coil | What the sides are doing | e.m.f. |
|---|---|---|
| Coil **horizontal** (parallel to the field) | Moving straight **across** the field lines, cutting them **fastest** | **Maximum** (a peak or a trough) |
| Coil **vertical** (at 90° to the field) | Moving **along** the field lines, not cutting them | **Zero** |

1. One full turn of the coil gives **one complete wave**: up to a peak, down through zero to a trough, and back to zero.
2. The e.m.f. is **positive** for half a turn and **negative** for the other half, because each side of the coil moves up, then down.

### What changes the graph

| Change | Effect on the graph |
|---|---|
| Turn the coil **faster** | The peaks get **higher** (bigger e.m.f.) and the waves get **closer together** (higher frequency) |
| Stronger magnet or more turns | The peaks get **higher**; the frequency stays the same |

**Real-life example:** power station generators turn **50 times a second** in Pakistan (50 Hz) and **60 times a second** in Saudi Arabia (60 Hz). That sets the frequency of the mains supply.

## Common mistakes

- Saying the e.m.f. is biggest when the coil is vertical. It is **zero** then: the sides move along the field lines.
- Confusing slip rings (a.c. generator) with a split-ring commutator (d.c. motor, topic 4.5.5).
- Saying the brushes turn with the coil. The brushes stay **still**; the slip rings turn.

## Exam tips

- On an e.m.f.-time graph, mark one peak with "coil horizontal" and one zero with "coil vertical".
- For "how do you get a bigger e.m.f.", give: **turn faster**, **stronger magnet**, **more turns**.`,
  "4.5.3": `## What you need to know

- The **pattern** and **direction** of the magnetic field round a **straight wire** and a **solenoid** carrying a current.
- An **experiment** to find these field patterns.
- How the magnetic effect of a current is used in **relays** and **loudspeakers**.
- Extended and O Level: how the **strength** of the field varies, and how changing the **size** and **direction** of the current changes the field.

## Key words

| Word | Meaning |
|---|---|
| Solenoid | A long coil of wire |
| Electromagnet | A solenoid, usually with a soft iron core, that is magnetic only while a current flows |
| Relay | A switch worked by an electromagnet |
| Right-hand grip rule | A way to find the direction of the field round a current |

## The field round a straight wire

![The magnetic field round a straight wire, seen from above with the current coming up out of the page: circles centred on the wire, getting further apart further away, with arrows going anticlockwise](/images/physics/4-5-3-wire.svg)

1. The field lines are **circles** centred on the wire.
2. The **direction** comes from the **right-hand grip rule**: grip the wire with your right hand, with your **thumb** pointing along the **current**. Your **fingers curl** the way the field goes.

### Experiment: plotting the field round a wire

1. Pass a thick vertical wire through a hole in a horizontal card.
2. Turn on a large current.
3. Sprinkle **iron filings** on the card and tap it: they form **circles** round the wire.
4. Put **plotting compasses** on the card. They point **round** the circles, showing the direction.
5. Reverse the current: the compasses all **turn round**.

## The field of a solenoid

![The magnetic field of a solenoid: field lines run straight and close together through the inside of the coil, and loop round outside from one end to the other, like the field of a bar magnet. The end where the field lines come out is the north pole](/images/physics/4-5-3-solenoid.svg)

1. Outside, the field looks like the field of a **bar magnet**.
2. **Inside**, the field lines are **straight**, **parallel** and **close together**: the field is strong and the same all through.
3. The end the field lines come **out of** is the **north pole**.
4. To find which end is N, use the **right-hand grip rule** on the coil: **fingers** curl the way the **current** goes round, and the **thumb** points to the **N pole**.

The experiment is the same as for the wire: use iron filings and plotting compasses on a card through which the solenoid passes.

## Uses: relays and loudspeakers

### The relay

![A relay: a small current in the coil makes the soft iron core magnetic. It attracts a pivoted iron armature, which pushes two contacts together and switches on a second circuit with a large current](/images/physics/4-5-3-relay.svg)

1. A **small current** flows through the coil, which becomes an **electromagnet**.
2. It attracts a pivoted soft iron **armature**.
3. The armature pushes two **contacts** together, closing a **second circuit**.
4. A small, safe current can switch on a **large current**: for example, starting a car's motor, or a street light switched by an LDR circuit.

### The loudspeaker

1. An **alternating current** flows through a coil attached to a paper or plastic **cone**.
2. The coil sits in the field of a **permanent magnet**.
3. As the current changes direction, the coil is pushed **in and out**, and the cone vibrates.
4. The vibrating cone makes **sound waves** with the same frequency as the current.

## Extended and O Level: field strength and changing the current

> **Extended and O Level only.** IGCSE Core students can skip from here to Common mistakes.

### Where the field is strongest

| Arrangement | Strongest | Weaker |
|---|---|---|
| Straight wire | **Close to the wire** (circles close together) | Further from the wire (circles spread out) |
| Solenoid | **Inside** the coil (uniform) | Outside, further from the ends |

### Changing the current

| Change | Effect on the field |
|---|---|
| **Bigger** current | **Stronger** field (field lines closer together) |
| **Reverse** the current | Field **reverses direction**: a solenoid's N and S poles swap |

A solenoid's field is also made stronger by **more turns** per metre and by adding a **soft iron core**.

## Common mistakes

- Drawing the field round a wire as straight lines. It is **circles**.
- Using the left hand for the grip rule. Use the **right** hand.
- Saying the field inside a solenoid is weak. It is **strongest** and most uniform inside.

## Exam tips

- When drawing circles round a wire, space them **further apart** as you move outwards, and add arrows.
- For a relay, describe the chain: **small current, electromagnet, armature attracted, contacts close, large current**.`,
  "4.5.4": `## What you need to know

- An **experiment** to show that a **force** acts on a current-carrying conductor in a magnetic field, and what happens when you **reverse** the current or the field.
- Extended and O Level: the **relative directions** of force, field and current (**Fleming's left-hand rule**).
- Extended only: the force on **beams of charged particles** in a magnetic field.
- O Level only: the field between two **parallel wires** and the **forces** between them.

## Key words

| Word | Meaning |
|---|---|
| Current-carrying conductor | A wire with a current flowing through it |
| Motor effect | The force on a current-carrying wire in a magnetic field |
| Fleming's left-hand rule | A way to find the direction of the force |
| Beam of charged particles | A stream of moving electrons or other charged particles |

## The motor effect

A wire carrying a current has its own magnetic field (topic 4.5.3). Put it in **another** magnetic field and the two fields interact: the wire feels a **force**. This is the **motor effect**.

### Experiment: the catapult

![A wire between the poles of a magnet, seen end on, with the north pole above and the south pole below so the field points down. The current flows into the page, and the force on the wire points to the left, at right angles to both the field and the current. Reversing the current makes the force point to the right](/images/physics/4-5-4-catapult.svg)

1. Hang a short piece of bare wire (or lay a copper rod on two metal rails) between the poles of a U-shaped magnet.
2. Connect it to a low-voltage power supply and switch on.
3. The wire **jumps** sideways: a force acts on it, at **right angles** to both the field and the current.

| Change | Effect on the force |
|---|---|
| **Reverse the current** | Force **reverses**: the wire jumps the other way |
| **Reverse the field** (turn the magnet round) | Force **reverses** |
| Reverse **both** | Force is in the **original** direction |
| Bigger current or stronger magnet | **Bigger** force |

> There is **no** force if the wire is **parallel** to the field lines. The force is biggest when the wire is at **90°** to the field.

## Extended and O Level: Fleming's left-hand rule

> **Extended and O Level only.** IGCSE Core students can skip from here to Common mistakes.

The force, the field and the current are all at **right angles** to each other. Use your **left hand**:

![Fleming's left-hand rule: the thumb, first finger and second finger of the left hand held at right angles. The thumb shows the force (motion), the first finger shows the field, and the second finger shows the current](/images/physics/4-5-4-lhr.svg)

| Finger (left hand) | Points along |
|---|---|
| **Thu**mb | **Thrust** (the force, the motion) |
| **F**irst finger | **F**ield (from N to S) |
| Se**c**ond finger | **C**urrent (conventional, + to −) |

**Problem:** A wire runs from left to right across a field that points into the page. Which way is the force?

1. First finger into the page (field).
2. Second finger to the right (current).
3. Your thumb now points **up** the page.

**Answer:** up the page

## Extended only: beams of charged particles

> **Extended only.** IGCSE Core and O Level students can skip this section.

A beam of moving charged particles is a current, so it also feels a force in a magnetic field. The beam **curves**.

1. For a beam of **positive** particles, use the left-hand rule with the second finger along the beam's direction.
2. For a beam of **electrons** (negative), the conventional current is in the **opposite** direction to their motion. Point your second finger **against** the way the electrons travel.
3. The force is always at right angles to the motion, so the beam bends into a **curve**.

## O Level only: forces between parallel wires

> **O Level only.** IGCSE students can skip from here to Common mistakes.

Two long **parallel wires** carrying currents each sit in the other's magnetic field, so each feels a force.

| Currents | Force between the wires |
|---|---|
| In the **same** direction | **Attract** |
| In **opposite** directions | **Repel** |

1. Between two wires with currents in the **same** direction, their fields point in **opposite** directions and partly cancel. The field is **weaker** between the wires than outside, so the wires are pushed **together**.
2. With currents in **opposite** directions, the fields between the wires point the **same** way and add up. The field is **stronger** between them, so the wires are pushed **apart**.

## Common mistakes

- Using the right hand for the motor effect. Motors use the **left** hand.
- Forgetting that the electron flow is **opposite** to conventional current.
- Saying reversing both the current and the field reverses the force. Reversing both gives the **same** direction as before.

## Exam tips

- When using Fleming's left-hand rule, say which finger is which before giving the answer.
- In the catapult experiment, say what you see (the wire moves) and what each change does to the direction.`,
  "4.5.5": `## What you need to know

- That a current-carrying **coil** in a magnetic field may feel a **turning effect**.
- That the turning effect **increases** with **more turns** on the coil, a **bigger current** and a **stronger magnetic field**.
- Extended and O Level: how an **electric motor** works, including the **split-ring commutator** and the **brushes**.

## Key words

| Word | Meaning |
|---|---|
| d.c. motor | A machine that uses direct current to make something turn |
| Turning effect | The moment (topic 1.5.2) that makes the coil rotate |
| Split-ring commutator | A ring split into two halves, fixed to the coil, which reverses the current every half turn |
| Brushes | Carbon blocks that press on the commutator and carry current into the coil |

## The turning effect on a coil

Put a rectangular coil carrying a current in a magnetic field:

1. The two long **sides** of the coil carry current in **opposite directions**.
2. So the motor effect (topic 4.5.4) pushes one side **up** and the other side **down**.
3. These two forces make a **turning effect**, and the coil **rotates**.

| Change | Effect on the turning effect |
|---|---|
| **More turns** on the coil | **Bigger**: each turn adds its own force |
| **Bigger current** | **Bigger** |
| **Stronger** magnetic field | **Bigger** |
| Reverse the current or the field | Coil turns the **other way** |

**Real-life examples:** electric fans, washing machines, hair dryers, toy cars, electric vehicles, the motor that spins a hard disc.

## Extended and O Level: how a d.c. motor keeps turning

> **Extended and O Level only.** IGCSE Core students can skip from here to Common mistakes.

![A d.c. motor: a rectangular coil between the north and south poles of a magnet. The ends of the coil are fixed to the two halves of a split-ring commutator. Two carbon brushes press on the commutator and connect it to a d.c. supply. Arrows show the force up on one side of the coil and down on the other](/images/physics/4-5-5-motor.svg)

1. Current flows in through one **brush**, into one half of the **commutator**, round the **coil**, and out through the other half and the other brush.
2. The forces on the two sides of the coil (one up, one down) make it **turn**.
3. When the coil reaches the **vertical** position, the gaps in the split ring pass the brushes. Each brush now touches the **other half** of the ring.
4. This **reverses the current** in the coil every **half turn**.
5. So the side that was being pushed **up** is now on the other side, and is pushed **down**. The forces keep turning the coil in the **same direction**.
6. The coil's **momentum** carries it past the vertical position, where the forces have no turning effect.

> Without the commutator, the coil would just rock back and forth and stop in the vertical position.

**Ways to make a motor more powerful and smoother:** more turns, a bigger current, a stronger magnet, winding the coil on a **soft iron core**, and using **several coils** at different angles.

## Common mistakes

- Saying the commutator reverses the current every full turn. It is every **half** turn.
- Confusing the split-ring commutator (d.c. motor) with slip rings (a.c. generator).
- Saying the brushes rotate. The **commutator** rotates; the brushes stay still.

## Exam tips

- To explain the commutator, use the words: "reverses the current in the coil every half turn, so the coil keeps turning the same way".
- List the three ways to increase the turning effect: **more turns, bigger current, stronger field**.`,
  "4.5.6": `## What you need to know

- What a simple **transformer** is: two coils on a **soft iron core**.
- The terms **primary**, **secondary**, **step-up** and **step-down**.
- How to use **Vp ÷ Vs = Np ÷ Ns**.
- How transformers are used for **high-voltage transmission** of electricity, and the **advantages** of high voltages.
- Extended and O Level: **how** a transformer works.
- Extended only: **IpVp = IsVs** for a 100% efficient transformer, and using **P = I²R** to explain why high voltages reduce power losses.

## Key words

| Word | Meaning |
|---|---|
| Transformer | A device that changes the size of an **alternating** voltage |
| Primary coil | The input coil, connected to the a.c. supply |
| Secondary coil | The output coil |
| Step-up transformer | Makes the voltage **bigger**: more turns on the secondary |
| Step-down transformer | Makes the voltage **smaller**: fewer turns on the secondary |
| National grid | The network of cables that carries electricity from power stations to homes |

## The transformer

![A transformer: a square soft iron core with a primary coil wound on the left side, connected to an a.c. input, and a secondary coil wound on the right side, connected to the output](/images/physics/4-5-6-transformer.svg)

A transformer has:

1. A **primary coil**, connected to the a.c. input.
2. A **secondary coil**, which gives the output.
3. A **soft iron core** linking the two coils. Soft iron is easily magnetised and demagnetised.

| Type | Turns | Voltage |
|---|---|---|
| **Step-up** | Secondary has **more** turns than primary | Output voltage is **bigger** |
| **Step-down** | Secondary has **fewer** turns than primary | Output voltage is **smaller** |

## The transformer equation

> **Vp ÷ Vs = Np ÷ Ns**

| Symbol | Means |
|---|---|
| Vp, Vs | Voltage across the primary and the secondary |
| Np, Ns | Number of turns on the primary and the secondary |

**Problem:** A phone charger transformer has 2000 turns on the primary and 100 turns on the secondary. The mains input is 230 V. Find the output voltage.

1. Vp ÷ Vs = Np ÷ Ns, so Vs = Vp × Ns ÷ Np.
2. Vs = 230 × 100 ÷ 2000.
3. Vs = 11.5 V.

**Answer:** 11.5 V (a step-down transformer)

**Problem:** A power station generator gives 25 000 V. A transformer steps this up to 400 000 V. If the primary has 500 turns, how many turns does the secondary need?

1. Ns = Np × Vs ÷ Vp = 500 × 400 000 ÷ 25 000.
2. Ns = 8000 turns.

**Answer:** 8000 turns

## High-voltage transmission

![The national grid: a power station, a step-up transformer raising the voltage to 400 000 V for the long-distance cables on pylons, then a step-down transformer near the town lowering it to 230 V for homes](/images/physics/4-5-6-grid.svg)

1. Power stations produce electricity at about 25 000 V.
2. A **step-up** transformer raises it to a very **high voltage** (such as 400 000 V) for the long-distance cables.
3. Near towns, **step-down** transformers lower it in stages to a **safe** voltage for homes (230 V in many countries).

**Advantages of transmitting at high voltage:**

1. For the same power, a high voltage means a **small current**.
2. A small current wastes **less energy** heating the cables, so **less power is lost**.
3. Thinner, **cheaper** cables can be used.

## Extended and O Level: how a transformer works

> **Extended and O Level only.** IGCSE Core students can skip from here to Common mistakes.

1. An **alternating current** in the primary coil makes an **alternating magnetic field** in the soft iron core.
2. The core carries this **changing** field through the secondary coil.
3. The changing field **induces an alternating e.m.f.** in the secondary coil (electromagnetic induction, topic 4.5.1).

> A transformer only works with **a.c.** A steady d.c. makes a **steady** field, which does not change, so nothing is induced in the secondary.

## Extended only: power and power losses

> **Extended only.** IGCSE Core and O Level students can skip this section.

### Power in and power out

For a transformer that is **100% efficient**, the power going in equals the power coming out:

> **Ip × Vp = Is × Vs**

**Problem:** A 100% efficient transformer steps 230 V down to 11.5 V. The primary current is 0.50 A. Find the secondary current.

1. Ip × Vp = Is × Vs.
2. 0.50 × 230 = Is × 11.5.
3. Is = 115 ÷ 11.5 = 10 A.

**Answer:** 10 A. Stepping the voltage **down** steps the current **up**.

### Power lost in cables: P = I²R

The power wasted heating a cable is:

> **P = I² × R**

**Problem:** A power station sends 1 000 000 W (1 MW) along cables with a total resistance of 10 Ω. Compare the power lost at 10 000 V and at 100 000 V.

| Voltage | Current I = P ÷ V | Power lost = I² × R |
|---|---|---|
| 10 000 V | 1 000 000 ÷ 10 000 = 100 A | 100² × 10 = 100 000 W (10% wasted) |
| 100 000 V | 1 000 000 ÷ 100 000 = 10 A | 10² × 10 = 1000 W (0.1% wasted) |

1. Ten times the voltage gives one tenth of the current.
2. The power lost depends on **current squared**, so it falls to **one hundredth**.

**Answer:** 100 000 W at 10 000 V, but only 1000 W at 100 000 V. That is why the grid uses very high voltages.

## Common mistakes

- Saying a transformer works with d.c. It needs **a.c.**
- Putting the numbers in the wrong places: keep **p** with **p** and **s** with **s**.
- Saying a step-up transformer gives more power. It raises the **voltage** but lowers the **current**; the power cannot increase.

## Exam tips

- Learn the advantages of high-voltage transmission as a chain: **high voltage, low current, less heating, less energy lost**.
- Check your answer: if the secondary has more turns, the output voltage must be bigger.`,
  "4.6": `## What you need to know

> **O Level only.** This whole topic is for O Level 5054. It is not in the IGCSE 0625 syllabus.

- That an **oscilloscope** displays **waveforms**: it shows how a p.d. changes with time.
- How to use the **Y-gain** setting to measure a **p.d.**
- How to use the **timebase** setting to measure **short time intervals**, and so find the **frequency** of a signal.
- You do **not** need to know how an oscilloscope is built.

## Key words

| Word | Meaning |
|---|---|
| Oscilloscope | An instrument that draws a graph of p.d. against time on a screen |
| Trace | The line drawn on the screen |
| Division | One square of the grid on the screen (usually 1 cm) |
| Y-gain | How many volts each division up the screen stands for (V/div) |
| Timebase | How much time each division across the screen stands for (ms/div) |
| Period | The time for one complete wave |
| Peak p.d. | The biggest p.d., measured from the centre line to the top of a wave |

## What an oscilloscope shows

An oscilloscope draws a **graph** on its screen:

1. The **vertical** (Y) direction shows **p.d.**
2. The **horizontal** (X) direction shows **time**.

So the trace shows the **shape** of a signal: a flat line for a steady d.c. p.d., a wave for a.c., or the shape of a sound wave from a microphone (topic 3.4).

## Measuring p.d. with the Y-gain

![An oscilloscope screen with a grid. An a.c. wave rises 3 divisions above the centre line at its peaks, and one complete wave is 4 divisions wide. The settings show Y-gain 2 V per division and timebase 5 ms per division](/images/physics/4-6-scope.svg)

> **p.d. = number of divisions × Y-gain**

**Problem:** The peak of the wave is 3 divisions above the centre line. The Y-gain is 2 V/div. Find the peak p.d.

1. Peak p.d. = 3 × 2.
2. Peak p.d. = 6 V.

**Answer:** 6 V

## Measuring time with the timebase

> **time = number of divisions × timebase setting**

**Problem:** One complete wave is 4 divisions wide. The timebase is 5 ms/div. Find the period and the frequency.

1. Period T = 4 × 5 ms = 20 ms = 0.020 s.
2. Frequency f = 1 ÷ T = 1 ÷ 0.020.
3. f = 50 Hz.

**Answer:** period 20 ms, frequency 50 Hz

> **frequency = 1 ÷ period**, with the period in **seconds**.

**Real-life uses:** checking the shape of a signal in electronic circuits, comparing sound waves (loudness, pitch and timbre in topic 3.4), and timing very short events such as an echo.

## Common mistakes

- Measuring the peak p.d. from the bottom of a trough to the top of a peak. That gives **twice** the peak p.d. Measure from the **centre line**.
- Forgetting to change ms to s before using f = 1 ÷ T.
- Counting the number of peaks instead of measuring the width of **one** complete wave.

## Exam tips

- Write down the setting with its unit (V/div or ms/div) before you calculate.
- For better accuracy, measure across **several** complete waves and divide by the number of waves.`,
  "5.1.1": `## What you need to know

- The structure of an atom: a **positively charged nucleus** with **negatively charged electrons** orbiting it.
- How atoms form **positive ions** (by losing electrons) and **negative ions** (by gaining electrons).
- Extended and O Level: how the **alpha-particle scattering experiment** gave evidence for the nuclear model of the atom.

## Key words

| Word | Meaning |
|---|---|
| Atom | The smallest part of an element |
| Nucleus | The tiny, heavy, positively charged centre of an atom |
| Electron | A tiny negatively charged particle that orbits the nucleus |
| Ion | An atom that has lost or gained electrons, so it has an overall charge |
| Alpha particle | A small, positively charged particle (a helium nucleus) given out by some radioactive materials |

## The structure of the atom

![A simple atom: a tiny positive nucleus in the centre with negative electrons in orbits around it. Most of the atom is empty space](/images/physics/5-1-1-atom.svg)

1. At the centre is a tiny **nucleus**. It is **positively charged**.
2. **Electrons** orbit the nucleus. They are **negatively charged**.
3. Most of the atom is **empty space**.
4. A normal atom is **neutral**: the positive charge of the nucleus equals the total negative charge of the electrons.

> The nucleus is about **100 000 times smaller** than the atom. If an atom were the size of a football stadium, the nucleus would be about the size of a pea on the centre spot.

## Ions

An atom can lose or gain electrons. It then has an overall charge and is called an **ion**.

| What happens | Result | Example |
|---|---|---|
| Atom **loses** one or more electrons | **Positive** ion (more positive charge than negative) | A sodium atom loses 1 electron and becomes Na⁺ |
| Atom **gains** one or more electrons | **Negative** ion (more negative charge than positive) | A chlorine atom gains 1 electron and becomes Cl⁻ |

> Only **electrons** move when ions form. The nucleus does not change.

## Extended and O Level: the alpha-particle scattering experiment

> **Extended and O Level only.** IGCSE Core students can skip from here to Common mistakes.

About 100 years ago, scientists (Geiger and Marsden, working with Rutherford) fired **alpha particles** at a very thin sheet of **gold foil** and watched where they went.

![Alpha particles fired at gold atoms: most pass straight through the empty space, a few are deflected by small angles when they pass near a nucleus, and a very few bounce almost straight back after heading straight at a nucleus](/images/physics/5-1-1-scattering.svg)

| What they saw | What it showed |
|---|---|
| **Most** alpha particles went **straight through** | The atom is mostly **empty space**, and the nucleus is **very small** |
| **Some** were deflected (bent) through **small angles** | The nucleus is **positively charged**: it repels the positive alpha particles that pass close to it |
| A **very few** bounced **back** | The nucleus contains **most of the mass** of the atom: it is heavy enough to turn a fast alpha particle right round |

This disproved the older "plum pudding" model, where positive charge was spread through the whole atom. It led to the **nuclear model**: a tiny, heavy, positive nucleus with electrons around it.

## Common mistakes

- Saying the nucleus is negative. It is **positive**; the electrons are negative.
- Saying a positive ion has gained protons. It has **lost electrons**.
- Saying most alpha particles bounced back. **Most** went straight through; only a **very few** bounced back.

## Exam tips

- For the scattering experiment, link each observation to one conclusion, as in the table.
- Learn the three conclusions: **small nucleus with empty space around it**, **most of the mass**, **positive charge**.`,
  "5.1.2": `## What you need to know

- That the nucleus is made of **protons** and **neutrons**, and the relative charges of protons, neutrons and electrons.
- What the **proton number (Z)** and **nucleon number (A)** are, and how to find the number of **neutrons**.
- How to use **nuclide notation**.
- What an **isotope** is.
- Extended and O Level: **nuclear fission** and **nuclear fusion**, with nuclide equations.
- Extended only: how Z and A link to the **relative charge** and **relative mass** of the nucleus.
- O Level only: **chain reactions** and how a nuclear reactor is **controlled**.

## Key words

| Word | Meaning |
|---|---|
| Proton | A particle in the nucleus with a positive charge |
| Neutron | A particle in the nucleus with no charge |
| Nucleon | Any particle in the nucleus: a proton or a neutron |
| Proton number (atomic number), Z | The number of protons in the nucleus |
| Nucleon number (mass number), A | The total number of protons and neutrons in the nucleus |
| Isotope | A form of an element with the same number of protons but a different number of neutrons |
| Nuclide | A particular nucleus, with a particular number of protons and neutrons |

## Inside the nucleus

The nucleus contains **protons** and **neutrons**.

| Particle | Where it is | Relative charge | Relative mass |
|---|---|---|---|
| Proton | Nucleus | **+1** | 1 |
| Neutron | Nucleus | **0** | 1 |
| Electron | Orbiting the nucleus | **−1** | About 1/2000 (almost nothing) |

## Proton number, nucleon number and nuclide notation

![Nuclide notation for carbon-12: the nucleon number 12 written at the top left of the symbol C, and the proton number 6 at the bottom left. Underneath: 6 protons and 12 minus 6 equals 6 neutrons](/images/physics/5-1-2-nuclide.svg)

> **number of neutrons = nucleon number − proton number = A − Z**

In **nuclide notation**, the nucleon number A is written at the **top left** of the element symbol, and the proton number Z at the **bottom left**. For example, carbon-12 is written with 12 at the top left and 6 at the bottom left of C.

**Problem:** Uranium-235 has proton number 92 and nucleon number 235. How many protons, neutrons and electrons does a neutral atom have?

1. Protons = Z = 92.
2. Neutrons = A − Z = 235 − 92 = 143.
3. A neutral atom has as many electrons as protons: 92.

**Answer:** 92 protons, 143 neutrons, 92 electrons

> Every atom of the same **element** has the same proton number. Change the number of protons and you have a different element.

## Isotopes

**Isotopes** are forms of the same element with the **same number of protons** but a **different number of neutrons**. An element may have several isotopes.

| Isotope | Protons (Z) | Neutrons (A − Z) | Nucleon number (A) |
|---|---|---|---|
| Carbon-12 | 6 | 6 | 12 |
| Carbon-13 | 6 | 7 | 13 |
| Carbon-14 | 6 | 8 | 14 |

All three are carbon, because they all have 6 protons, and they react chemically in the same way. Carbon-14 is radioactive (see topic 5.2.3).

## Extended and O Level: fission and fusion

> **Extended and O Level only.** IGCSE Core students can skip from here to Common mistakes.

![Fission: a neutron hits a uranium-235 nucleus, which splits into two smaller nuclei and releases three neutrons and energy. Fusion: two light hydrogen nuclei join to make a helium nucleus, releasing a neutron and energy](/images/physics/5-1-2-fission-fusion.svg)

### Nuclear fission

**Fission** is the **splitting** of a large nucleus into two smaller nuclei.

1. A slow **neutron** is absorbed by a large nucleus such as **uranium-235**.
2. The nucleus becomes unstable and **splits** into two smaller **daughter nuclei**.
3. It also releases **two or three neutrons** and a large amount of **energy**.

> **²³⁵₉₂U + ¹₀n → ¹⁴¹₅₆Ba + ⁹²₃₆Kr + 3 ¹₀n + energy**

Check the equation balances:

1. Top numbers (nucleons): 235 + 1 = 236, and 141 + 92 + 3 = 236.
2. Bottom numbers (charge): 92 + 0 = 92, and 56 + 36 + 0 = 92.

Fission is used in **nuclear power stations**.

### Nuclear fusion

**Fusion** is the **joining** of two light nuclei to make a heavier nucleus.

> **²₁H + ³₁H → ⁴₂He + ¹₀n + energy**

Check: top numbers 2 + 3 = 5 and 4 + 1 = 5; bottom numbers 1 + 1 = 2 and 2 + 0 = 2.

Fusion releases energy in the **Sun** and other **stars**. It needs a huge temperature, because the positive nuclei repel each other and must collide very fast to join.

### Mass and energy

In both fission and fusion, the total **mass** of the particles after the reaction is very slightly **less** than before. This "missing" mass has been changed into a large amount of **energy**. (You do not need to calculate it.)

## Extended only: what Z and A tell you

> **Extended only.** IGCSE Core and O Level students can skip this section.

1. The **proton number Z** tells you the **relative charge** of the nucleus: a nucleus with Z = 6 has a charge of +6 (relative to one proton).
2. The **nucleon number A** tells you the **relative mass** of the nucleus: a nucleus with A = 12 has about 12 times the mass of one proton.

## O Level only: chain reactions and nuclear reactors

> **O Level only.** IGCSE students can skip from here to Common mistakes.

![A chain reaction: one neutron splits a uranium nucleus, releasing three neutrons. Each of these splits another nucleus, releasing more neutrons, so the number of fissions grows quickly](/images/physics/5-1-2-chain.svg)

1. Each fission releases **two or three neutrons**.
2. Each of these can cause **another** fission, which releases more neutrons, and so on.
3. This is a **chain reaction**. Uncontrolled, it grows very fast and releases a huge amount of energy (as in a nuclear bomb).

In a **nuclear reactor**, the chain reaction is **controlled** so that, on average, exactly **one** neutron from each fission causes another fission.

| Part | What it does |
|---|---|
| **Moderator** (water or graphite) | Slows down the fast neutrons, so they are more likely to be absorbed by uranium-235 and cause fission |
| **Control rods** (boron or cadmium) | **Absorb** neutrons. Lowering them in slows the reaction; raising them out speeds it up |
| **Coolant** (water or gas) | Carries the heat away from the reactor core to make steam for the turbines |

## Common mistakes

- Saying the nucleon number is the number of neutrons. It is protons **plus** neutrons.
- Saying isotopes have different numbers of protons. They have the **same** protons, different **neutrons**.
- Mixing up fission (**splitting**) and fusion (**joining**).

## Exam tips

- Always check nuclide equations: the top numbers must add up the same on both sides, and so must the bottom numbers.
- To find neutrons, always use A − Z.`,
  "5.2.1": `## What you need to know

- What **background radiation** is, and its main **sources**.
- That ionising radiation is measured with a **detector** connected to a **counter**.
- That **count rate** is measured in counts per second or counts per minute.
- Extended and O Level: how to find the **corrected count rate** by taking away the background.
- O Level only: which detectors are used for **alpha**, **beta** and **gamma** radiation.

## Key words

| Word | Meaning |
|---|---|
| Ionising radiation | Radiation that can knock electrons off atoms, turning them into ions |
| Background radiation | Radiation that is around us all the time, from natural and man-made sources |
| Detector | A device that responds when ionising radiation hits it, such as a Geiger-Müller tube |
| Count rate | The number of counts the detector records each second or each minute |
| Corrected count rate | The count rate from a source after the background count rate has been taken away |

## Background radiation

**Background radiation** is the ionising radiation that is around us **all the time**, wherever we are. It is not dangerous at normal levels.

The main sources:

| Source | Where it comes from |
|---|---|
| **Radon gas** in the air | A radioactive gas that seeps out of rocks and soil, and can collect in houses. In most places it is the **largest** single source of background radiation |
| **Rocks and buildings** | Rocks such as granite contain radioactive elements; so do bricks and concrete made from them |
| **Food and drink** | Tiny amounts of radioactive isotopes, such as potassium-40 in bananas, are taken into our bodies |
| **Cosmic rays** | High-energy radiation from space. People on long aeroplane flights get more |

Smaller amounts come from medical X-rays and from nuclear power and past nuclear tests.

## Detecting and measuring radiation

![A Geiger-Müller tube pointing at a radioactive source, connected by a cable to a counter that shows the number of counts](/images/physics/5-2-1-detector.svg)

1. Ionising radiation is detected with a **detector** connected to a **counter**. A common one is the **Geiger-Müller (GM) tube**.
2. Each time radiation enters the tube, it makes a small pulse of current, and the counter adds **one count**.
3. The **count rate** is the number of counts in a certain time, in **counts per second** or **counts per minute**.

> Even with no source nearby, the counter keeps clicking. That is the background radiation.

## Extended and O Level: corrected count rate

> **Extended and O Level only.** IGCSE Core students can skip from here to Common mistakes.

A detector near a source records radiation from the source **and** from the background. To find the count rate from the source alone:

> **corrected count rate = measured count rate − background count rate**

**Problem:** With no source, a GM tube records 15 counts/min. With a source in place, it records 75 counts/min. Find the corrected count rate.

1. Corrected count rate = 75 − 15.
2. Corrected count rate = 60 counts/min.

**Answer:** 60 counts/min

> Measure the background for a **long** time (several minutes) and find the average, because radioactive decay is random.

## O Level only: which detector for which radiation

> **O Level only.** IGCSE students can skip from here to Common mistakes.

| Radiation | Detector |
|---|---|
| **Alpha** particles | A **cloud chamber** (alpha particles leave short, thick, straight tracks) or a **spark counter** (alpha particles cause sparks between two wires) |
| **Beta** and **gamma** radiation | A **Geiger-Müller tube** and counter |

Alpha particles cannot get through the window of most GM tubes, so other detectors are used for them.

## Common mistakes

- Forgetting to take away the background count before using a count rate.
- Saying background radiation comes only from nuclear power stations. Most of it is **natural**: radon, rocks, food and cosmic rays.
- Giving a count rate without its unit (counts/s or counts/min).

## Exam tips

- Learn the four main background sources: **radon gas, rocks and buildings, food and drink, cosmic rays**.
- In any experiment with a source, say you would **measure the background first** and subtract it.`,
  "5.2.2": `## What you need to know

- That radiation is given out by a nucleus **spontaneously** and in **random** directions.
- What **alpha (α)**, **beta (β)** and **gamma (γ)** radiation are, and how they compare in **ionising effect** and **penetrating power**.
- Extended and O Level: how α, β and γ are **deflected** by electric and magnetic fields.
- Extended only: **why** they have different ionising effects, using **kinetic energy** and **charge**.

## Key words

| Word | Meaning |
|---|---|
| Spontaneous | Happens by itself, without any cause from outside |
| Random | Cannot be predicted: you cannot tell which nucleus will decay next, or when, or which way the radiation will go |
| Ionising effect | How strongly the radiation knocks electrons off atoms it passes |
| Penetrating power | How far the radiation can travel through materials |
| Alpha particle (α) | Two protons and two neutrons: a helium nucleus |
| Beta particle (β) | A fast-moving electron, given out by the nucleus |
| Gamma ray (γ) | High-frequency electromagnetic radiation |

## The three types of radiation

Emission from a nucleus is **spontaneous** (nothing triggers it) and **random** in direction.

| | Alpha (α) | Beta (β) | Gamma (γ) |
|---|---|---|---|
| What it is | 2 protons + 2 neutrons (a helium nucleus) | A fast electron from the nucleus | An electromagnetic wave |
| Charge | +2 | −1 | 0 |
| Mass | Heavy (4) | Very light | None |
| Ionising effect | **Strong** | Medium | **Weak** |
| Penetrating power | **Weak** | Medium | **Strong** |
| Stopped by | A sheet of **paper**, a few cm of air, or skin | A few mm of **aluminium** | Several cm of **lead** or thick concrete (reduced, not fully stopped) |

![Alpha, beta and gamma radiation going towards a sheet of paper, a few millimetres of aluminium and a thick block of lead. Alpha is stopped by the paper, beta passes the paper but is stopped by the aluminium, and gamma passes through both and is only reduced by the lead](/images/physics/5-2-2-penetration.svg)

> The more strongly radiation ionises, the **less** it penetrates. Alpha uses up its energy quickly by ionising lots of atoms, so it does not get far.

## Extended and O Level: deflection in electric and magnetic fields

> **Extended and O Level only.** IGCSE Core students can skip from here to Common mistakes.

![Alpha, beta and gamma radiation passing between two charged plates. Alpha bends a little towards the negative plate, beta bends a lot towards the positive plate, and gamma goes straight through](/images/physics/5-2-2-deflection.svg)

| Radiation | In an electric field (between charged plates) | In a magnetic field |
|---|---|---|
| Alpha (+) | Bends **a little** towards the **negative** plate | Bends a little one way |
| Beta (−) | Bends **a lot** towards the **positive** plate | Bends a lot the **opposite** way to alpha |
| Gamma (no charge) | **Not** deflected | **Not** deflected |

1. Alpha and beta are deflected because they are **charged**. They bend in **opposite** directions because their charges are opposite.
2. Beta bends **more** than alpha because it is **much lighter**.
3. Gamma has **no charge**, so it goes straight on.

> In a magnetic field, use Fleming's left-hand rule (topic 4.5.4). Remember that beta particles are negative, so the conventional current is **opposite** to the direction they move.

## Extended only: why alpha ionises most

> **Extended only.** IGCSE Core and O Level students can skip this section.

| Radiation | Kinetic energy | Charge | Ionising effect |
|---|---|---|---|
| Alpha | Large, and it is slow and heavy, so it spends a long time near each atom | **+2** (biggest) | **Strongest** |
| Beta | Smaller mass, much faster | −1 | Medium |
| Gamma | No charge to pull on electrons | 0 | **Weakest** |

1. A **bigger charge** pulls or pushes harder on the electrons of atoms it passes, so it knocks more of them off.
2. Alpha particles are **slow and heavy** with a large kinetic energy. They spend longer near each atom and can ionise many atoms before losing all their energy.
3. Gamma rays have **no charge**, so they only rarely ionise an atom.

## Common mistakes

- Saying gamma is stopped by aluminium. Gamma needs thick **lead** or concrete, and even then is only reduced.
- Mixing up ionising and penetrating: alpha is the **most** ionising and the **least** penetrating.
- Saying beta particles are electrons from the electron shells. They come from the **nucleus**.

## Exam tips

- Learn the table: paper, aluminium, lead.
- In deflection questions, say which way each bends **and** why (its charge), and that beta bends more because it is lighter.`,
  "5.2.3": `## What you need to know

- That **radioactive decay** is a change in an **unstable** nucleus that gives out α, β and/or γ radiation, and that it is **spontaneous** and **random**.
- That in **α-decay** and **β-decay**, the nucleus becomes a **different element**.
- Extended and O Level: how to write **decay equations** in nuclide notation.
- Extended only: **why** some isotopes are radioactive, and what happens in **β-decay** (a neutron becomes a proton and an electron).

## Key words

| Word | Meaning |
|---|---|
| Unstable nucleus | A nucleus that will decay at some point, giving out radiation |
| Radioactive decay | The change of an unstable nucleus, giving out α, β or γ radiation |
| Parent nucleus | The nucleus before it decays |
| Daughter nucleus | The nucleus left after the decay |

## Radioactive decay

Some nuclei are **unstable**. Sooner or later, each one **decays**: it changes and gives out radiation.

1. Decay is **spontaneous**: nothing outside makes it happen, and heating or squeezing the material does not change it.
2. Decay is **random**: you cannot predict **which** nucleus will decay next, or **when**.
3. But with millions of nuclei, the **average** behaviour is very predictable. That is why the half-life (topic 5.2.4) is the same every time.

| Decay | What changes |
|---|---|
| **Alpha** decay | The nucleus loses 2 protons and 2 neutrons. It becomes a **different element** |
| **Beta** decay | One neutron turns into a proton. The nucleus becomes a **different element** |
| **Gamma** emission | The nucleus loses energy only. It stays the **same element** |

## Extended and O Level: decay equations

> **Extended and O Level only.** IGCSE Core students can skip from here to Common mistakes.

In a decay equation, the top numbers (nucleon numbers) and the bottom numbers (proton numbers, or charges) must **add up to the same** on both sides.

| Particle | Nuclide notation |
|---|---|
| Alpha particle | ⁴₂He (or ⁴₂α) |
| Beta particle | ⁰₋₁e (or ⁰₋₁β) |
| Gamma ray | ⁰₀γ |

### Alpha decay

> **²³⁸₉₂U → ²³⁴₉₀Th + ⁴₂He**

1. Nucleon number goes **down by 4**: from 238 to 234.
2. Proton number goes **down by 2**: from 92 to 90. Uranium becomes thorium.
3. Check: 234 + 4 = 238, and 90 + 2 = 92.

### Beta decay

> **¹⁴₆C → ¹⁴₇N + ⁰₋₁e**

1. Nucleon number **stays the same**: 14.
2. Proton number goes **up by 1**: from 6 to 7. Carbon becomes nitrogen.
3. Check: 14 + 0 = 14, and 7 + (−1) = 6.

### Gamma emission

> **⁹⁹ᵐ₄₃Tc → ⁹⁹₄₃Tc + ⁰₀γ**

The small **m** after 99 means the nucleus has extra energy stored in it. Some exam papers show this with a star (*) instead.

Nothing changes in the numbers: the nucleus just gives out its extra **energy** as gamma. It is still the same element.

**Problem:** Radium-226 (proton number 88) decays by alpha emission to radon (Rn). Write the equation.

1. Nucleon number: 226 − 4 = 222.
2. Proton number: 88 − 2 = 86.
3. ²²⁶₈₈Ra → ²²²₈₆Rn + ⁴₂He.

**Answer:** ²²⁶₈₈Ra → ²²²₈₆Rn + ⁴₂He

## Extended only: why nuclei decay

> **Extended only.** IGCSE Core and O Level students can skip this section.

### Why some isotopes are radioactive

An isotope may be unstable because:

1. It has **too many neutrons** compared with protons, or
2. Its nucleus is **too heavy** (too many nucleons in total, as in uranium).

Alpha decay, beta decay and gamma emission all make the nucleus **more stable**. Beta decay and alpha decay can reduce the number of excess neutrons, and alpha decay makes a heavy nucleus lighter.

### What happens in beta decay

In beta decay, a **neutron** in the nucleus changes into a **proton** and an **electron**:

> **neutron → proton + electron**

The proton stays in the nucleus (so the proton number goes up by 1). The electron is thrown out at high speed: that is the **beta particle**.

## Common mistakes

- In alpha decay, taking away 4 from the proton number. Take 4 from the **nucleon** number and 2 from the **proton** number.
- In beta decay, changing the nucleon number. It stays the **same**; the proton number goes **up** by 1.
- Saying gamma emission changes the element. It does **not**.

## Exam tips

- After writing a decay equation, check both the top and bottom numbers balance.
- Use a periodic table (given in the exam) to name the new element from its proton number.`,
  "5.2.4": `## What you need to know

- What the **half-life** of an isotope is.
- How to use half-life in simple calculations, with **tables** or **decay curves**.
- Extended and O Level: how the **type of radiation** and the **half-life** decide which isotope is used for smoke alarms, food irradiation, sterilising, thickness control and cancer treatment.
- Extended only: how to find the half-life from data where the **background has not been taken away**.
- O Level only: **carbon-14 dating**.

## Key words

| Word | Meaning |
|---|---|
| Half-life | The time taken for **half** the nuclei of an isotope in any sample to decay |
| Activity | How many nuclei decay each second. Shown by the count rate |
| Decay curve | A graph of count rate (or number of nuclei) against time |

## What half-life means

Radioactive decay is random, but with millions of nuclei the pattern is regular. In every half-life, **half** of the undecayed nuclei decay.

> **Half-life** is the time taken for **half** the nuclei of that isotope in any sample to decay.

So in each half-life, the **count rate** (activity) also **halves**.

![A decay curve: count rate starts at 800 counts per minute and halves every 2 hours, to 400, then 200, then 100. Dashed lines show each half-life of 2 hours on the time axis](/images/physics/5-2-4-curve.svg)

| Time (hours) | 0 | 2 | 4 | 6 |
|---|---|---|---|---|
| Count rate (counts/min) | 800 | 400 | 200 | 100 |

1. Pick a starting count rate on the curve (800).
2. Find the time when it has dropped to **half** (400). That time, **2 hours**, is the half-life.
3. Check with another pair: 400 drops to 200 between 2 h and 4 h, again 2 hours.

**Problem:** A sample contains 80 g of a radioactive isotope with a half-life of 5 days. How much of that isotope is left after 15 days?

1. Number of half-lives = 15 ÷ 5 = 3.
2. Halve three times: 80 g, then 40 g, then 20 g, then 10 g.

**Answer:** 10 g

**Problem:** The count rate from a source falls from 640 to 40 counts/min in 12 minutes. Find the half-life.

1. Count the halvings: 640, 320, 160, 80, 40. That is 4 half-lives.
2. Half-life = 12 ÷ 4 = 3 minutes.

**Answer:** 3 minutes

> The count rate never quite reaches zero: it keeps halving. In practice, after about 10 half-lives very little is left.

## Extended and O Level: choosing an isotope

> **Extended and O Level only.** IGCSE Core students can skip from here to Common mistakes.

To choose an isotope for a job, think about two things:

1. **Type of radiation:** does it need to pass **through** something (beta or gamma), or be **stopped** easily (alpha)?
2. **Half-life:** does the source need to last a **long** time, or should it decay **quickly** so it does not stay dangerous?

| Use | Radiation | Half-life | Why |
|---|---|---|---|
| **Household smoke alarm** (americium-241) | Alpha | Long (hundreds of years) | Alpha ionises the air strongly but is stopped by the smoke and by the case, so it is safe. A long half-life means no replacing |
| **Irradiating food** to kill bacteria (cobalt-60) | Gamma | Fairly long (years) | Gamma passes right through the packed food. The food does not become radioactive |
| **Sterilising medical equipment** (cobalt-60) | Gamma | Fairly long | Gamma passes through the sealed packets and kills bacteria inside |
| **Measuring and controlling thickness** of paper or thin metal sheets | Beta | Long | Some beta passes through thin sheets. If the sheet gets thicker, fewer get through, and the rollers are adjusted. Alpha would all be stopped; gamma would all pass through |
| **Thickness of thick steel** | Gamma | Long | Only gamma can pass through thick metal |
| **Diagnosing cancer** (tracers such as technetium-99m) | Gamma | Short (hours) | Gamma passes out of the body to a detector. A short half-life means little stays in the patient |
| **Treating cancer** (cobalt-60) | Gamma | Fairly long | Beams of gamma from different directions meet at the tumour and kill the cancer cells |

![A paper-making machine: paper passes between a beta source below and a detector above. If the detector's count rate falls, the paper is too thick and the rollers move closer together](/images/physics/5-2-4-thickness.svg)

## Extended only: half-life when background is included

> **Extended only.** IGCSE Core and O Level students can skip this section.

Real readings include the **background** count. Before finding the half-life, **subtract the background** from every reading. If you do not, the readings never halve properly, and the half-life comes out too long.

**Problem:** The background count rate is 20 counts/min. A source gives these readings (background not taken away). Find the half-life.

| Time (min) | 0 | 10 | 20 | 30 |
|---|---|---|---|---|
| Measured count rate (counts/min) | 420 | 220 | 120 | 70 |
| Corrected count rate (counts/min) | 400 | 200 | 100 | 50 |

1. Subtract 20 from each reading to get the corrected count rate (bottom row).
2. The corrected count rate halves every 10 minutes: 400, 200, 100, 50.

**Answer:** 10 minutes

> Without subtracting, 420 would drop to 210 somewhere after 10 minutes, giving the wrong answer.

## O Level only: carbon-14 dating

> **O Level only.** IGCSE students can skip from here to Common mistakes.

Living things take in carbon all their lives, including a small, steady amount of radioactive **carbon-14**. When they **die**, they stop taking it in, and the carbon-14 starts to decay. Its **half-life is about 5700 years**.

By measuring how much carbon-14 is left in an old piece of wood, bone or cloth, we can work out how long ago it died.

**Problem:** A piece of ancient wood has one quarter (1/4) of the carbon-14 activity of living wood. How old is it? (Half-life of carbon-14 = 5700 years)

1. Going from 1 to 1/2 to 1/4 is 2 half-lives.
2. Age = 2 × 5700 = 11 400 years.

**Answer:** about 11 400 years

## Common mistakes

- Saying half-life is half the time it takes for the whole sample to decay. A sample never fully decays.
- Saying the mass of the sample halves. Only the amount of the **original isotope** halves; the sample turns into daughter products.
- Forgetting to subtract the background count rate.

## Exam tips

- Count halvings step by step: write each halving out, then multiply by the half-life.
- On a decay curve, read the half-life at least twice from different starting points and take the average.`,
  "5.2.5": `## What you need to know

- The effects of **ionising radiation** on living things: **cell death**, **mutations** and **cancer**.
- How radioactive materials are **moved**, **used** and **stored** safely.
- Extended and O Level: the three ways to reduce exposure: **less time**, **more distance**, and **shielding**.

## Key words

| Word | Meaning |
|---|---|
| Ionising radiation | Radiation (alpha, beta, gamma, X-rays) that can knock electrons off atoms and damage living cells |
| Mutation | A change in the DNA of a cell |
| Exposure | How much radiation a person receives |
| Shielding | Material placed between the source and people to absorb the radiation |

## Why ionising radiation is dangerous

When ionising radiation passes through the body, it can damage the **cells**:

| Effect | What happens |
|---|---|
| **Cell death** | A large dose kills cells. Very large doses cause radiation sickness and burns |
| **Mutations** | Damage to **DNA** changes how the cell works |
| **Cancer** | Mutated cells may divide out of control, forming a tumour |

> **Outside** the body, alpha is the least dangerous: it is stopped by skin. **Inside** the body (if swallowed or breathed in), alpha is the **most** dangerous, because all its ionising damage is done to nearby cells.

## Moving, using and storing sources safely

| Situation | Safe practice |
|---|---|
| **Storing** | Keep sources in **lead-lined boxes**, locked away in a labelled store with the radiation warning sign |
| **Moving** | Carry sources in their lead-lined boxes. Keep them **away from your body** |
| **Using** | Pick sources up with long **tongs**, never your hands. Point the source **away** from people. Use it for the shortest time needed, then put it straight back |
| **Workers** | People who work with radiation wear a **film badge** or dosimeter that records how much radiation they receive |

## Extended and O Level: time, distance and shielding

> **Extended and O Level only.** IGCSE Core students can skip from here to Common mistakes.

![Three ways to reduce exposure to a radioactive source: spend less time near it, increase the distance using long tongs, and put shielding such as lead between the source and people](/images/physics/5-2-5-safety.svg)

| Precaution | How it reduces exposure | Example |
|---|---|---|
| **Reduce exposure time** | Less time near the source means less radiation is received | Take readings quickly; put the source away as soon as you have finished |
| **Increase distance** | Radiation spreads out and is absorbed by air, so less reaches you further away | Use long tongs; stand back; radiographers leave the room during an X-ray |
| **Use shielding** | A material absorbs the radiation before it reaches you | Lead-lined boxes, lead aprons, thick concrete walls around nuclear reactors and X-ray rooms |

**Real-life example:** a hospital radiographer taking X-rays stands behind a **lead screen**, in another room, and only switches on the X-rays for a **fraction of a second**. All three precautions at once.

## Common mistakes

- Saying alpha is always the least dangerous. It is the **most** dangerous **inside** the body.
- Saying radiation makes objects radioactive. Being exposed to radiation (irradiation) does not make something radioactive; being contaminated by a radioactive material does.
- Giving vague answers like "be careful". Name a specific precaution and explain how it helps.

## Exam tips

- Learn the three effects: **cell death, mutations, cancer**.
- For safety questions, use the three ideas: **time, distance, shielding**, with an example of each.`,
  "6.1.1": `## What you need to know

- That the Earth **spins** on a tilted axis once in about **24 hours**, which gives **day and night**.
- That the Earth **orbits** the Sun once in about **365 days**, and that the tilt of its axis gives the **seasons**.
- That the Moon orbits the Earth about once a **month**, which gives its **phases**.
- That light from the Sun takes about **500 s** (just over 8 minutes) to reach the Earth.
- Extended and O Level: that the Earth's orbit is an **ellipse** that is almost a circle, and how to use **v = 2πr ÷ T** for orbital speed.

## Key words

| Word | Meaning |
|---|---|
| Axis | The imaginary line through the North and South Poles that the Earth spins around |
| Rotation | The Earth spinning on its axis, once in about 24 hours |
| Orbit | The path of one object moving around another, such as the Earth around the Sun |
| Orbital period | The time for one complete orbit |
| Phases of the Moon | The changing shape of the lit part of the Moon that we see from Earth |

## Day and night

1. The Earth **spins** (rotates) on its axis once in about **24 hours**.
2. At any moment, the half of the Earth facing the Sun has **day**. The half facing away has **night**.
3. As the Earth spins from west to east, the Sun seems to rise in the **east**, move across the sky and set in the **west**. The Sun is not really moving across the sky: we are turning.

## A year and the seasons

The Earth **orbits** the Sun once in about **365 days**. That is one **year**.

The Earth's axis is **tilted** (by about 23°), and the tilt always points the same way in space as the Earth goes round the Sun.

![The Earth at two places in its orbit around the Sun. On the left the northern half leans towards the Sun: summer in the north. On the right it leans away: winter in the north](/images/physics/6-1-1-seasons.svg)

1. When the **northern** half of the Earth leans **towards** the Sun, the Sun is higher in the sky there, days are longer and sunlight is more concentrated. It is **summer** in the north.
2. Six months later, the northern half leans **away** from the Sun. The Sun is lower, days are shorter and the sunlight is spread over a bigger area. It is **winter** in the north.
3. The southern half always has the opposite season. When it is summer in Pakistan, it is winter in Australia.

> The seasons are **not** caused by the Earth being closer to the Sun in summer. They are caused by the **tilt** of the axis.

## The Moon and its phases

The Moon **orbits** the Earth about once a **month** (about 27 days). It does not give out its own light. We see it because it **reflects sunlight**.

![The Moon at eight places around the Earth, with the Sun's light coming from the right. Each position shows how the Moon looks from Earth, from new moon to full moon and back](/images/physics/6-1-1-moon-phases.svg)

1. One half of the Moon is always lit by the Sun.
2. As the Moon goes round the Earth, we see **different amounts** of its lit half.
3. When the Moon is between the Earth and the Sun, we see none of the lit half: a **new moon**.
4. When the Earth is between the Moon and the Sun, we see all of the lit half: a **full moon**.
5. In between we see a **crescent**, a **half moon** and a **gibbous** moon. The full cycle of phases takes about a month.

## How long light takes to reach us

Light travels at **3.0 × 10⁸ m/s**. The Sun is about **1.5 × 10¹¹ m** from the Earth.

**Problem:** How long does light from the Sun take to reach the Earth?

1. time = distance ÷ speed.
2. time = (1.5 × 10¹¹) ÷ (3.0 × 10⁸).
3. time = 500 s.

**Answer:** 500 s (just over 8 minutes)

> When you look at the Sun (never directly!), you see it as it was about 8 minutes ago.

## Extended and O Level: orbital speed

> **Extended and O Level only.** IGCSE Core students can skip from here to Common mistakes.

The Earth's orbit is an **ellipse** (a stretched circle), but it is so close to a circle that we can treat it as one.

In one orbit, the Earth travels once round a circle of radius r. The distance round a circle is **2πr**. So:

> **average orbital speed v = 2πr ÷ T**

where r is the average radius of the orbit (in m) and T is the orbital period (in s).

**Problem:** The Earth orbits the Sun at an average radius of 1.5 × 10¹¹ m. The orbital period is 365 days. Find the Earth's average orbital speed.

1. Change the period to seconds: T = 365 × 24 × 60 × 60 = 3.15 × 10⁷ s.
2. v = 2πr ÷ T = (2 × π × 1.5 × 10¹¹) ÷ (3.15 × 10⁷).
3. v = (9.42 × 10¹¹) ÷ (3.15 × 10⁷).
4. v = 3.0 × 10⁴ m/s.

**Answer:** 30 000 m/s (30 km/s)

**Problem:** The Moon orbits the Earth at an average radius of 3.84 × 10⁸ m. Its orbital period is 27.3 days. Find its average orbital speed.

1. T = 27.3 × 24 × 60 × 60 = 2.36 × 10⁶ s.
2. v = (2 × π × 3.84 × 10⁸) ÷ (2.36 × 10⁶).
3. v = (2.41 × 10⁹) ÷ (2.36 × 10⁶).
4. v = 1020 m/s.

**Answer:** about 1000 m/s (1.0 km/s)

**Problem:** A satellite orbits the Earth at a radius of 4.2 × 10⁷ m with a speed of 3.1 × 10³ m/s. Find its orbital period in hours.

1. Rearrange: T = 2πr ÷ v.
2. T = (2 × π × 4.2 × 10⁷) ÷ (3.1 × 10³).
3. T = (2.64 × 10⁸) ÷ (3.1 × 10³) = 85 000 s.
4. In hours: 85 000 ÷ 3600 = 23.6 h.

**Answer:** about 24 hours. This satellite goes round once a day, so it stays above the same place on Earth.

## Common mistakes

- Saying summer happens because the Earth is closer to the Sun. The **tilt** causes the seasons.
- Saying the Moon's phases are caused by the Earth's shadow. The phases come from how much of the **lit half** we can see. (The Earth's shadow on the Moon is an eclipse, which is rare.)
- Using the orbital period in days in v = 2πr ÷ T. Change it to **seconds** first.
- Using the diameter instead of the radius in 2πr.

## Exam tips

- Learn the three periods: Earth spins in about **24 hours**, orbits the Sun in about **365 days**, Moon orbits the Earth in about **one month**.
- For "explain day and night", mention that the Earth **rotates on its axis** and only the half facing the Sun is lit.
- For "explain the seasons", mention the **tilted axis** and that each hemisphere leans towards the Sun for part of the year.`,
  "6.1.2": `## What you need to know

- What the **Solar System** contains: the Sun, eight planets in order, minor planets, moons and smaller bodies such as comets.
- That the strength of **gravity** at a planet's surface depends on the planet's **mass**, and that gravity gets **weaker** further from the planet.
- That the **Sun** has most of the mass of the Solar System, and its **gravity** keeps the planets in orbit.
- How to work out how long **light** takes to travel across the Solar System.
- IGCSE only: why the inner planets are **small and rocky** and the outer planets are **large and gaseous** (the **accretion model**).
- Extended and O Level: how to **read planetary data**, and why the Sun's gravity and the planets' **orbital speeds** fall with distance.
- Extended only: **elliptical orbits**, and why an object moves **faster** when it is nearer the Sun.

## Key words

| Word | Meaning |
|---|---|
| Planet | A large body that orbits the Sun and has cleared other objects from its path |
| Minor planet | A smaller body orbiting the Sun, such as a dwarf planet (for example Pluto) or an asteroid |
| Asteroid | A rocky object orbiting the Sun, most of them in the asteroid belt between Mars and Jupiter |
| Comet | A small body of ice and dust that orbits the Sun, often in a very stretched orbit |
| Moon (natural satellite) | A body that orbits a planet |
| Gravitational field strength | The force of gravity on each kilogram of mass, in N/kg |

## What is in the Solar System?

![The Sun on the left and the eight planets in order from it: Mercury, Venus, Earth, Mars, the asteroid belt, Jupiter, Saturn, Uranus and Neptune. Not to scale](/images/physics/6-1-2-solar-system.svg)

The Solar System contains:

1. **One star**: the Sun.
2. **Eight planets**. In order from the Sun: **Mercury, Venus, Earth, Mars, Jupiter, Saturn, Uranus, Neptune**.
3. **Minor planets**: dwarf planets such as **Pluto**, and **asteroids**, most of which are in the asteroid belt between Mars and Jupiter.
4. **Moons** orbiting most of the planets. Earth has one; Jupiter and Saturn have dozens each.
5. Smaller bodies such as **comets**.

> A way to remember the order: **M**y **V**ery **E**asy **M**ethod **J**ust **S**peeds **U**p **N**aming.

## Gravity in the Solar System

1. The strength of gravity at a planet's surface depends on the planet's **mass**. A more massive planet pulls harder. Jupiter's surface gravity is about 2.5 times the Earth's; Mars's is about 0.4 times the Earth's.
2. Gravity gets **weaker** as you move **further** from a planet.
3. The **Sun** contains almost all (about 99.8%) of the mass of the Solar System, so it has by far the strongest gravity.
4. The **Sun's gravitational attraction** is the force that keeps the planets, minor planets and comets in their orbits. Without it, each planet would fly off in a straight line.

## Light travel times

Light travels at **3.0 × 10⁸ m/s**. Distances in the Solar System are so large that even light takes minutes or hours.

**Problem:** Jupiter is about 7.8 × 10¹¹ m from the Sun. How long does sunlight take to reach Jupiter?

1. time = distance ÷ speed.
2. time = (7.8 × 10¹¹) ÷ (3.0 × 10⁸).
3. time = 2600 s.
4. In minutes: 2600 ÷ 60 = 43 minutes.

**Answer:** 2600 s (about 43 minutes)

**Problem:** A rover on Mars sends a radio signal to Earth when Mars is 2.25 × 10¹¹ m away. Radio waves travel at the speed of light. How long does the signal take?

1. time = (2.25 × 10¹¹) ÷ (3.0 × 10⁸).
2. time = 750 s = 12.5 minutes.

**Answer:** 750 s. This is why rovers cannot be driven "live" with a joystick from Earth.

## IGCSE only: why inner planets are rocky and outer planets are gassy

> **IGCSE only (Core and Extended).** O Level students can skip this section.

The four **inner** planets (Mercury, Venus, Earth, Mars) are **small and rocky**. The four **outer** planets (Jupiter, Saturn, Uranus, Neptune) are **large and gaseous**. The **accretion model** explains this:

1. About 4.6 billion years ago, there was a huge cloud of **gas and dust** in space. It was mostly **hydrogen and helium**, with small amounts of heavier elements such as iron, silicon and oxygen.
2. **Gravity** pulled the cloud together. As it shrank it started to **spin** and flattened into a disc: the **accretion disc**.
3. Most of the material fell to the centre and formed the **Sun**.
4. **Near the Sun** it was very **hot**. Only rock and metal could stay solid, so small rocky lumps stuck together to make the small **rocky** inner planets.
5. **Far from the Sun** it was **cold**. Ices could also form, so there was much more solid material. These cores grew big enough for their gravity to pull in huge amounts of **hydrogen and helium gas**, making the large **gas** planets.

## Extended and O Level: planetary data

> **Extended and O Level only.** IGCSE Core students can skip from here to Common mistakes.

You may be given a table of data about the planets and asked what it shows. Approximate values:

| Planet | Distance from Sun / million km | Orbital period | Density / g/cm³ | Surface temperature / °C | Surface gravity / N/kg |
|---|---|---|---|---|---|
| Mercury | 58 | 88 days | 5.4 | 170 | 3.7 |
| Venus | 108 | 225 days | 5.2 | 460 | 8.9 |
| Earth | 150 | 365 days | 5.5 | 15 | 9.8 |
| Mars | 228 | 687 days | 3.9 | −65 | 3.7 |
| Jupiter | 778 | 12 years | 1.3 | −110 | 23 |
| Saturn | 1430 | 29 years | 0.7 | −140 | 10 |
| Uranus | 2870 | 84 years | 1.3 | −195 | 8.7 |
| Neptune | 4500 | 165 years | 1.6 | −200 | 11 |

What the data shows:

1. **Orbital period** increases with distance from the Sun. The further planets have a longer path **and** move more slowly.
2. **Density**: the inner planets are dense (rock and metal, about 4 to 5.5 g/cm³); the outer planets have low density (mostly gas). Saturn would float on water! If a table gives density in kg/m³ instead, multiply g/cm³ by 1000: Earth is 5.5 g/cm³ = 5500 kg/m³ and water is 1.0 g/cm³ = 1000 kg/m³.
3. **Surface temperature** generally falls with distance from the Sun. **Venus** breaks the pattern: it is hotter than Mercury because its thick carbon dioxide atmosphere traps heat.
4. **Surface gravity** depends on the planet's **mass** (and size), not on its distance from the Sun. Mercury and Mars have the same surface gravity even though they are at very different distances.

## Extended and O Level: gravity and speed further from the Sun

1. The **Sun's gravitational field strength** gets **weaker** as distance from the Sun increases.
2. So planets further from the Sun are pulled less strongly and move round their orbits more **slowly**. The **orbital speed** decreases with distance.

| Planet | Average orbital speed / km/s |
|---|---|
| Mercury | 48 |
| Earth | 30 |
| Jupiter | 13 |
| Neptune | 5.4 |

> Outer planets have **both** a longer path and a lower speed. That is why Neptune takes 165 years to go round once.

## Extended only: elliptical orbits

> **Extended only.** IGCSE Core and O Level students can skip this section.

1. Planets, minor planets and comets move in **elliptical** orbits (stretched circles).
2. The Sun is **not** at the centre of an ellipse. It is at a point off to one side (unless the orbit is almost a circle, as for the Earth).
3. Comets often have very stretched orbits: they come very close to the Sun, then travel far out beyond the planets.

![A very stretched elliptical orbit with the Sun off-centre near one end. The comet moves fast where it is close to the Sun and slowly where it is far away](/images/physics/6-1-2-ellipse.svg)

An object in an elliptical orbit **speeds up** as it gets nearer the Sun and **slows down** as it moves away. This is explained by **conservation of energy**:

1. As the object moves **towards** the Sun, it falls in the Sun's gravitational field. Its **gravitational potential energy decreases**.
2. The total energy stays the same, so its **kinetic energy increases**. It moves **faster**.
3. As it moves **away** from the Sun, it gains gravitational potential energy and loses kinetic energy. It moves **slower**.

> It is like a ball rolling down into a dip and up the other side: fastest at the bottom, slowest at the top.

## Common mistakes

- Mixing up the order of the planets. Learn the mnemonic.
- Saying Pluto is a planet. It is a **dwarf planet** (a minor planet).
- Saying surface gravity depends on distance from the Sun. It depends on the planet's own **mass**.
- Saying outer planets take longer only because their path is longer. They also move **more slowly**.
- (Extended) Putting the Sun at the centre of an elliptical orbit.

## Exam tips

- "What keeps a planet in orbit?" Answer: the **gravitational attraction of the Sun**.
- In data questions, describe the **pattern** first ("as distance increases, the period increases"), then point out any **exception** (such as Venus's temperature).
- For light travel time, use time = distance ÷ speed with speed = 3.0 × 10⁸ m/s, and check your distance is in **metres**.`,
  "6.2.1": `## What you need to know

- That the Sun is a **star** of **medium size**, made mostly of **hydrogen** and **helium**.
- That the Sun gives out most of its energy as **infrared**, **visible light** and **ultraviolet** radiation.
- Extended and O Level: that stars are powered by **nuclear fusion**, and that in a stable star **hydrogen** fuses into **helium**.

## Key words

| Word | Meaning |
|---|---|
| Star | A huge ball of hot gas that gives out its own light, powered by nuclear reactions |
| Infrared | Electromagnetic radiation that we feel as heat |
| Ultraviolet | Electromagnetic radiation with shorter wavelength than visible light; it causes sunburn |
| Nuclear fusion | Two light nuclei joining to make a heavier nucleus, releasing energy |

## The Sun is a star

1. The Sun is a **star**, just like the stars we see at night. It looks so much bigger and brighter only because it is so much **closer** to us.
2. The Sun is a **medium-sized** star. Some stars are hundreds of times bigger; many are smaller.
3. The Sun is made mostly of **hydrogen** (about three quarters of its mass) and **helium** (about one quarter). There are only small amounts of other elements.

## The energy the Sun gives out

The Sun radiates energy as **electromagnetic waves**. Most of it is in three parts of the spectrum:

| Radiation | What it does when it reaches Earth |
|---|---|
| **Infrared** | Warms the Earth and our skin |
| **Visible light** | Lets us see; plants use it for photosynthesis |
| **Ultraviolet** | Causes sunburn and tanning; most is absorbed by the ozone layer |

> All three travel through the vacuum of space at the speed of light, **3.0 × 10⁸ m/s**.

## Extended and O Level: what powers the Sun

> **Extended and O Level only.** IGCSE Core students can skip from here to Common mistakes.

1. Stars are powered by **nuclear reactions** that release energy. The Sun is not "burning" like a fire: there is no oxygen to burn with.
2. In the core of a **stable** star like the Sun, the temperature is about 15 million °C and the pressure is enormous.
3. Under these conditions, **hydrogen nuclei fuse** (join) to make **helium** nuclei. This is **nuclear fusion** (see topic 5.1.2).
4. In each fusion, a tiny amount of **mass** is changed into a large amount of **energy**. This energy travels out through the Sun and is radiated from its surface.
5. The Sun has enough hydrogen to keep fusing for billions more years.

> Fusion needs very high temperature and pressure because nuclei are positive and repel each other. Only in a star's core are they forced close enough to join.

## Common mistakes

- Saying the Sun is a very large star. It is a **medium-sized** star.
- Saying the Sun "burns" hydrogen like a fuel in a fire. It uses **nuclear fusion**, not burning.
- Mixing up fusion and fission. The Sun uses **fusion** (joining small nuclei), not fission (splitting large ones).
- Forgetting **infrared** when listing the Sun's radiation. It is a big part of what the Sun gives out.

## Exam tips

- Learn the three: the Sun is **medium-sized**, mostly **hydrogen and helium**, and radiates mostly **infrared, visible and ultraviolet**.
- For "what is the source of the Sun's energy", write: **nuclear fusion of hydrogen into helium** in the core.`,
  "6.2.2": `## What you need to know

- That **galaxies** are each made of many **billions of stars**, and the Sun is a star in the **Milky Way** galaxy.
- That the other stars in the Milky Way are **much further** from us than the Sun.
- What a **light-year** is.
- Extended and O Level: the **life cycle of a star**, and how it depends on the star's **mass**.
- Extended only: that one light-year is **9.5 × 10¹⁵ m**, and how to convert distances.

## Key words

| Word | Meaning |
|---|---|
| Galaxy | A huge group of many billions of stars, held together by gravity |
| Milky Way | The galaxy our Sun is in |
| Light-year | The distance light travels through a vacuum in one year |
| Nebula | A cloud of gas and dust in space |
| Protostar | A cloud of gas and dust collapsing under gravity, before it becomes a star |

## Galaxies and stars

1. A **galaxy** is a huge group of **many billions of stars**, held together by gravity.
2. The **Sun** is one star in the **Milky Way** galaxy.
3. The other stars in the Milky Way are **much further** from the Earth than the Sun is. The Sun is about 8 light-minutes away; the next nearest star, **Proxima Centauri**, is about **4.2 light-years** away.

## The light-year

Distances to stars are so huge that metres and kilometres are awkward. Astronomers use the **light-year**:

> **One light-year is the distance light travels through a vacuum in one year.**

1. A light-year is a **distance**, not a time, even though it has "year" in it.
2. If a star is 100 light-years away, its light took 100 years to reach us. We see the star as it **was** 100 years ago.

## Extended and O Level: the life cycle of a star

> **Extended and O Level only.** IGCSE Core students can skip from here to Common mistakes.

![The life cycle of a star. A nebula forms a protostar, then a stable star. A less massive star becomes a red giant, then a planetary nebula with a white dwarf. A more massive star becomes a red supergiant, then a supernova, leaving a neutron star or a black hole, and a nebula that can form new stars](/images/physics/6-2-2-life-cycle.svg)

**How every star starts:**

1. A star forms from a cloud of **interstellar gas and dust** (a nebula) that contains **hydrogen**.
2. **Gravity** pulls the cloud together. It collapses and **heats up**, forming a **protostar**.
3. When the core is hot enough, hydrogen starts to **fuse** into helium. The star becomes **stable**: the **inward pull of gravity** is balanced by the **outward pressure** caused by the high temperature in the core. The Sun is at this stage now.
4. Eventually, every star **runs out of hydrogen** in its core.
5. Once the core hydrogen has turned into helium, the star **expands**. Most stars become **red giants**. More massive stars become **red supergiants**.

**What happens next depends on the star's mass:**

| Less massive star (like the Sun) | More massive star |
|---|---|
| Becomes a **red giant** | Becomes a **red supergiant** |
| The outer layers drift away to form a **planetary nebula** | It **explodes** as a **supernova** |
| A small, hot, dense **white dwarf** is left at the centre | A **neutron star** or a **black hole** is left |

**After a supernova:**

1. The supernova throws out a **nebula** containing hydrogen and **new, heavier elements** made in the star.
2. This nebula may later collapse to form **new stars with orbiting planets**. The atoms in your body, other than hydrogen, were made inside stars.

> **Planetary nebula** has nothing to do with planets. Early astronomers named it because it looked like a planet through their telescopes.

## Extended only: light-years in metres

> **Extended only.** IGCSE Core and O Level students can skip this section.

> **1 light-year = 9.5 × 10¹⁵ m**

You can check this: distance = speed × time = (3.0 × 10⁸ m/s) × (365 × 24 × 60 × 60 s) = 9.5 × 10¹⁵ m.

**Problem:** Proxima Centauri is 4.2 light-years away. Find this distance in metres.

1. distance = 4.2 × 9.5 × 10¹⁵ m.
2. distance = 4.0 × 10¹⁶ m.

**Answer:** 4.0 × 10¹⁶ m

**Problem:** A star is 1.9 × 10¹⁸ m away. How far is this in light-years?

1. distance in light-years = (1.9 × 10¹⁸) ÷ (9.5 × 10¹⁵).
2. distance = 200 light-years.

**Answer:** 200 light-years

## Common mistakes

- Saying a light-year is a unit of **time**. It is a unit of **distance**.
- Mixing up the order of the life cycle. Learn it as a story: cloud, protostar, stable star, red giant or supergiant, then the end.
- Saying the Sun will explode as a supernova. The Sun is not massive enough: it will become a red giant, then a **white dwarf**.
- Saying a planetary nebula forms planets. It is just the **outer layers** of a red giant drifting away.

## Exam tips

- Define the light-year in full: the distance light travels **through a vacuum in one year**.
- For "why is a star stable?", mention **both** forces: gravity **inwards** and pressure from the hot core **outwards**, and say they are **balanced**.
- In life-cycle questions, check whether the star is **less massive** or **more massive**, then follow the right branch.`,
  "6.2.3": `## What you need to know

- That the Milky Way is one of **many billions** of galaxies, and that it is about **100 000 light-years** across.
- What **redshift** is.
- That light from distant galaxies is **redshifted**, and that this is evidence that the Universe is **expanding** and supports the **Big Bang theory**.
- Extended and O Level: that the **further** away a galaxy is, the **greater** its redshift and the **faster** it is moving away.
- Extended only: **cosmic microwave background radiation**, the **Hubble constant H₀ = v ÷ d**, and how to estimate the **age of the Universe**.

## Key words

| Word | Meaning |
|---|---|
| Universe | Everything that exists: all of space, time, matter and energy |
| Redshift | An increase in the observed wavelength of electromagnetic radiation from stars and galaxies that are moving away from us |
| Recession speed | The speed at which a galaxy is moving away from us |
| Big Bang theory | The theory that the Universe began from a single, extremely hot and dense point and has been expanding ever since |

## Galaxies in the Universe

1. The **Milky Way** is just one of **many billions** of galaxies in the Universe.
2. The Milky Way is about **100 000 light-years** across. Light takes 100 000 years to cross it.
3. The nearest large galaxy, Andromeda, is about 2.5 million light-years away.

## Redshift

Each element gives out or absorbs light at its own set of wavelengths. These show as lines in a spectrum, like a fingerprint.

![Two spectra from violet to red. The top one is from a lab on Earth. The bottom one is from a distant galaxy: the same pattern of dark lines, but every line has moved towards the red end](/images/physics/6-2-3-redshift.svg)

1. When we look at light from a **distant galaxy**, we see the **same pattern** of lines as from a lab on Earth.
2. But every line has moved towards the **red** (longer wavelength) end of the spectrum.
3. This **increase in the observed wavelength** is called **redshift**.
4. Redshift happens when the source is **moving away** from us. The waves are stretched out.

> The same thing happens with sound: a siren sounds lower as an ambulance drives away from you, because the sound waves reaching you are stretched.

## Redshift and the Big Bang

1. Light from **distant galaxies** is **redshifted**. So distant galaxies are **moving away** from us.
2. Galaxies in **every direction** are moving away. This means the **Universe is expanding**.
3. If the Universe is expanding, then in the past everything was **closer together**. Going back far enough, everything was squeezed into a single, extremely hot, dense point.
4. This supports the **Big Bang theory**: the Universe began from a single point about 14 billion years ago and has been expanding ever since.

> Think of dots drawn on a balloon. As you blow it up, every dot moves away from every other dot. No dot is the centre.

## Extended and O Level: further means faster

> **Extended and O Level only.** IGCSE Core students can skip from here to Common mistakes.

When astronomers measure many galaxies, they find a clear pattern:

1. The **further** away a galaxy is, the **greater** its redshift.
2. A greater redshift means the galaxy is moving away **faster**. So more distant galaxies have a greater **recession speed**.

This is exactly what an expanding Universe would give. On the balloon, dots that start further apart move apart faster.

## Extended only: cosmic microwave background and the Hubble constant

> **Extended only.** IGCSE Core and O Level students can skip this section.

**Cosmic microwave background radiation (CMBR)**

1. Microwave radiation of a particular frequency reaches us from **every direction** in space, almost equally. This is the **cosmic microwave background radiation**.
2. It was produced **shortly after the Universe began**, when the Universe was very hot.
3. As the Universe **expanded**, this radiation was stretched to much longer wavelengths. It is now in the **microwave** part of the spectrum.
4. The CMBR is strong evidence for the Big Bang.

**Measuring speed and distance**

1. The **speed v** at which a galaxy moves away can be found from the **redshift** of its starlight: the bigger the change in wavelength, the faster it moves.
2. The **distance d** to a far galaxy can be found from the **brightness of a supernova** in it. Supernovae of a certain type all give out about the same amount of light, so the dimmer one looks, the further away it is.

**The Hubble constant**

The ratio of a galaxy's speed to its distance is the same for all galaxies. It is the **Hubble constant, H₀**:

> **H₀ = v ÷ d**

The current estimate is **H₀ = 2.2 × 10⁻¹⁸ per second** (with v in m/s and d in m).

**Problem:** A galaxy is moving away from us at 6.6 × 10⁶ m/s. How far away is it?

1. Rearrange: d = v ÷ H₀.
2. d = (6.6 × 10⁶) ÷ (2.2 × 10⁻¹⁸).
3. d = 3.0 × 10²⁴ m.

**Answer:** 3.0 × 10²⁴ m (about 320 million light-years)

**Problem:** A galaxy is 4.0 × 10²⁴ m away. Find its recession speed.

1. v = H₀ × d.
2. v = 2.2 × 10⁻¹⁸ × 4.0 × 10²⁴.
3. v = 8.8 × 10⁶ m/s.

**Answer:** 8.8 × 10⁶ m/s

**The age of the Universe**

If everything started at one point and has been moving apart, then time = distance ÷ speed = d ÷ v. Since H₀ = v ÷ d, this is 1 ÷ H₀:

> **age of the Universe ≈ 1 ÷ H₀**

**Problem:** Estimate the age of the Universe in years. (1 year = 3.15 × 10⁷ s.)

1. age = 1 ÷ (2.2 × 10⁻¹⁸) = 4.5 × 10¹⁷ s.
2. In years: (4.5 × 10¹⁷) ÷ (3.15 × 10⁷) = 1.4 × 10¹⁰ years.

**Answer:** about 1.4 × 10¹⁰ years (14 billion years)

> The answer for d ÷ v is the same for every galaxy. This supports the idea that all the matter in the Universe was once at a **single point**.

## Common mistakes

- Saying redshift means the galaxy **is red**. It means the wavelengths are **longer** than expected.
- Saying redshift shows the galaxy is moving **towards** us. It shows it is moving **away**.
- Saying the Big Bang was an explosion at one place in space. Space itself is expanding everywhere.
- (Extended) Forgetting that H₀ is in **per second**, so v must be in m/s and d in m.

## Exam tips

- Define redshift exactly: an **increase in the observed wavelength** of electromagnetic radiation from **receding** stars and galaxies.
- For "what is the evidence for the Big Bang?", say: light from distant galaxies is **redshifted**, so they are **moving away**, so the Universe is **expanding**. Extended: also mention the **CMBR**.
- (Extended) Learn H₀ = v ÷ d and age ≈ 1 ÷ H₀. Write H₀ = 2.2 × 10⁻¹⁸ per second if it is not given.`,
};

export function getPhysicsNotes(topic: string): string | undefined {
  return PHYSICS_NOTES[topic];
}
