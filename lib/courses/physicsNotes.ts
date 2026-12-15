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
};

export function getPhysicsNotes(topic: string): string | undefined {
  return PHYSICS_NOTES[topic];
}
