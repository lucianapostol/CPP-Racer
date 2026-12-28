# C++ Circuit (CPP Racer)

A lightweight, web-based C++ programming racing game (v1 — no database or build step required).

## How to Play

1. Clone this repository or click **Code → Download ZIP** on GitHub.
2. Open `index.html` in any modern web browser.
3. Answer C++ questions (4 multiple-choice options each) to drive your car around the circuit:
   - **+10 points** per correct answer boosts the car to the next checkpoint.
   - **100 points** finishes the lap and advances to the next difficulty level.
   - Use the top-bar toggle to switch wrong-answer rules between **Miss: 0 pts** (default) and **Miss: -10 pts** (strict mode).
   - Keyboard shortcuts: `1`–`4` or `A`–`D` to pick an answer, `Enter` or `Space` for the next question.

## Difficulty Levels (75 Questions Total)

| Level | Circuit | Difficulty | Topics |
| :--- | :--- | :--- | :--- |
| 1 | Rookie Oval | Easy | C++ Basics, Types, I/O & Operators |
| 2 | Apex Chicane | Medium | Conditionals, `switch`, Loops & Logic |
| 3 | Street Circuit | Intermediate | Functions, References, Arrays, `std::string` & `std::vector` |
| 4 | Night Grand Prix | Hard | Pointers, `nullptr`, Memory, Classes, `virtual` & OOP |
| 5 | Championship Finale | Expert | `auto`, Lambdas, Templates, Smart Pointers, STL & RAII |

## Project Files

- `index.html` — Semantic layout and game UI
- `styles.css` — Motorsport telemetry styling (automatic light & dark mode)
- `questions.js` — 5-level, 75-question C++ bank
- `game.js` — HTML5 Canvas track renderer, car physics, C++ syntax highlighter, and Web Audio SFX
