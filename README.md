# Calculator

A lightweight browser calculator built with vanilla JavaScript, HTML, and CSS. It supports basic arithmetic, percentage conversion, sign changes, keyboard input, and theme switching.

## Features

- Addition, subtraction, multiplication, and division
- Decimal numbers
- Positive/negative sign toggle for standalone values and expression operands
- Unary negative operands such as `5 * -2`
- Percentage conversion for the current number
- Clear-all control
- Keyboard support
- Light, dark, and randomized color themes
- Safe arithmetic parsing without JavaScript `eval()`
- Division-by-zero and invalid-expression handling

## Tech Stack

- HTML
- CSS
- Vanilla JavaScript
- LocalStorage for theme preference

## Getting Started

No dependencies or build tools are required.

Run a local static server from the repository root:

```bash
python -m http.server 8000
```

Open `http://localhost:8000`.

## Keyboard Shortcuts

| Key | Action |
| --- | --- |
| `0-9` | Enter a digit |
| `+`, `-`, `*`, `/` | Arithmetic operators |
| `.` | Decimal point |
| `Enter` or `=` | Calculate |
| `Backspace` | Delete the last character |
| `Escape` | Clear the display |

## Project Structure

```text
calculator/
├── assets/
│   ├── day.png
│   └── night.png
├── index.html
├── main.js
└── style.css
```

## Continuous Integration

GitHub Actions runs `node --check main.js` on pull requests and pushes to `main`. This checks JavaScript syntax; arithmetic behavior should also be checked in a browser.
