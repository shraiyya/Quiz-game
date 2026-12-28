# General knowledge quiz

A ten-question browser quiz with answer choices, progress, and a final score.

## Project scope

question.js holds the Question and Quiz constructors, answer key, rendering, and scoring. The app keeps progress in memory and resets on reload.

## Repository guide

- [index.html](index.html)
- [question.js](question.js)
- [stylesheet.css](stylesheet.css)

## Technical design

The browser renders one question at a time. A correct answer increments the score, and the final question switches to the results view.

## Technology

HTML, CSS, JavaScript.

## Setup and usage

Serve the repository root with python3 -m http.server 8000 --bind 127.0.0.1 and open http://localhost:8000/. No package installation or backend is required.

Start with [index.html](index.html).

## Results and limitations

question.js holds the Question and Quiz constructors, answer key, rendering, and scoring. The app keeps progress in memory and resets on reload.

## Next improvements

- Record a reproducible environment and verification steps for the selected artifact.
- Keep historical results distinct from newly measured outcomes.

## Attribution and reuse

This repository preserves historical coursework or project material. Third-party datasets, course material, and libraries retain their original terms. No new project-wide license is asserted.

[Historical project notes](HISTORICAL_README.md) retain the earlier description and credits.

The Olympic-medalist answer was corrected using the [IOC profile of Karnam Malleswari](https://www.olympics.com/ioc/news/karnam-malleswari-india-weightlifting).
