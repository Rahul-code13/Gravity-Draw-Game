# Gravity Draw

**Applicant:** RAHULKUMAR S (Reg. No. 26BCE2553)

**Round:** VIT-Stellar Web & Tech Junior Core, Round 1

**Task:** Task 3, Build an event-themed game

## Project summary

Gravity Draw is a browser game inspired by two VIT-Stellar events: **Celestial Dive** (stargazing) and **Aerovate** (rocket building and launching). You launch a rocket from a pad, and dark gravity wells bend its path. The goal is to fly through every star of a constellation and draw it, using as few rockets as possible.

- **Celestial Dive link:** 27 constellations to complete, each with a short fun fact shown after you finish it.
- **Aerovate link:** launching rockets and planning a trajectory with a limited number of attempts per level.

## Technology stack

- HTML, CSS and plain JavaScript with the Canvas API
- Web Audio API for sound effects
- Node.js (optional) for the level verification script
- No frameworks, no build step, no external libraries

## How to play

| Input | Action |
|---|---|
| Click or touch, drag back from the launch pad, release | Aim and launch (a longer pull gives more power) |
| R | Retry the level |
| M | Open level select |
| Enter / Space / click | Continue on result screens |

- **Objective:** light every star in the constellation before you run out of rockets. Lit stars stay lit between launches, so each rocket can finish what the last one started.
- **Feedback:** stars lit counter, rockets left, a 1 to 3 star rating, points per level, and a total score.
- **Replay:** Retry button or R, level select to replay any unlocked level.
- The dotted preview shows only the first part of the path, so you still have to plan the slingshot yourself.

## Prerequisites and setup

You only need a modern web browser.

```
git clone https://github.com/Rahul-code13/Gravity-Draw-Game.git
cd Gravity-Draw-Game
```

Then open `index.html` in your browser by double-clicking it. No install or build step is needed.

To run the optional level check (Node.js 16 or newer):

```
node tools/verify-levels.js
```

## Implemented features

- 27 constellations with increasing difficulty (1 to 4 gravity wells) and level unlocking
- Rocket launcher with a flame, drawn in code and rotated along its flight path
- Gravity physics: every well pulls with a force that gets weaker with distance, and the rocket's velocity updates every frame
- 1 to 3 star ratings, saved progress in the browser (localStorage), sound effects with a mute button
- Mouse and touch support
- Levels are generated from constellation data and fixed seeds, and checked by a script

## Verification

1. `node tools/verify-levels.js` simulates a grid of launch angles and powers for each level and confirms that all 27 levels can be completed within their rocket limit. All levels pass.
2. I played through the start screen, aiming, launching, winning, losing, retrying, level select and mute.
3. I opened the repository in a private browser window and from a fresh download to confirm that it loads and runs.

## Screenshots

The screenshots follow one play session, in order.

**1. A new level (Lyra).** Five stars, one gravity well, five rockets, and the rocket on its launch pad.

![A new level in Gravity Draw: Lyra with five stars and one gravity well](screenshots/01-level-start.png)

**2. Aiming.** Dragging back from the rocket shows a dotted preview of only the first part of the path.

![Aiming preview with a dotted path leaving the rocket](screenshots/02-aiming-preview.png)

**3. Rocket in flight (Delphinus).** The rocket's path curves around the gravity well, and stars it passes through light up (2 of 5 lit).

![Rocket path bending around a gravity well and lighting two stars](screenshots/03-rocket-flight.png)

**4. The constellation forms (Aries).** Lit stars are joined by gold lines (3 of 4 lit), and they stay lit between launches.

![Gold lines joining three lit stars of Aries](screenshots/04-constellation-forming.png)

**5. Level clear (Aries).** The result screen shows the star rating, the points earned, and a fun fact about the constellation.

![Level clear screen showing three stars, points and a fun fact](screenshots/05-level-clear.png)

**6. A harder level (Cassiopeia).** Later levels add more gravity wells, here two, so the path needs more planning.

![Cassiopeia level with two gravity wells and five stars](screenshots/06-harder-level.png)

## Known limitations

- Constellation shapes are simplified and not astronomically accurate. Only 27 of the 88 constellations are included. More can be added by appending a row to the `C` list in `index.html` and running `node tools/verify-levels.js --find`.
- The verification script uses a coarse grid, so it proves that a level is solvable but not how easy it is.
- Aiming needs a mouse or touch screen. There is no keyboard-only aiming yet.
- Progress is saved only in the current browser.

## Credits

All graphics and sounds are drawn or generated in code. I used no external images, audio, fonts or libraries. Constellation names and facts are general astronomy knowledge. I built this with the help of an AI coding assistant (Claude), and I can explain how the code works.
