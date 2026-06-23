# Mật Hình

Mật Hình is a hand-drawn Vietnamese rebus puzzle game. Players identify the
pictures, combine their Vietnamese names, and enter the resulting word or
phrase.

## Run locally

The project uses plain HTML, CSS, and JavaScript, so no build step is required.

1. Open `index.html` directly in a browser, or start a local static server.
2. For example, with Python:

   ```bash
   python -m http.server 8000
   ```

3. Visit <http://localhost:8000>.

A local server is recommended because the game requests optional AI-generated
clues and background artwork from Pollinations.

## How to play

1. Read the pictures from left to right.
2. Name each picture in Vietnamese.
3. Combine the names to discover the answer.
4. Enter the answer with the on-screen keyboard or a physical keyboard.
5. Select **Kiểm tra** or press `Enter`.

Answers may be entered without Vietnamese diacritics. A hint becomes available
after a short delay.

## Features

- Vietnamese picture-word puzzles
- Randomized puzzle rotation without immediate repeats
- Optional AI-generated clues and atmospheric backgrounds
- Built-in fallback clues
- Keyboard and on-screen input
- Sound effects, timer, and win tracking
- Progress saved in browser `localStorage`
- Responsive desktop and mobile layout

## Project structure

```text
.
├── index.html      # Page structure and app metadata
├── styles.css      # Visual design and responsive layout
├── app.js          # Puzzles, state, rendering, and game logic
└── app-icon.png    # Mật Hình app icon
```

## External services

The game uses the free Pollinations text and image endpoints when available.
Core gameplay still works if those requests fail.

## Technology

- HTML5
- CSS3
- Vanilla JavaScript
- Web Audio API
- Browser local storage

