# Calculator

A lightweight browser calculator built with vanilla JavaScript, HTML, and CSS. It supports basic arithmetic, percentage conversion, sign changes, keyboard input, and theme switching.

## Features

- Addition, subtraction, multiplication, and division
- Decimal values, including leading and trailing decimal points
- Unary negative operands and sign toggling
- Percentage conversion for the final operand
- Clear-all control
- Keyboard support
- Light, dark, and randomized color themes
- Safe arithmetic parsing without JavaScript `eval()`
- Division-by-zero, malformed-expression, and overflow handling

## Tech Stack

- HTML
- CSS
- Vanilla JavaScript ES modules
- Node.js built-in test runner
- LocalStorage for theme preference

## Getting Started

No third-party dependencies are required.

Run a local static server from the repository root:

```bash
python -m http.server 8000
```

Open `http://localhost:8000`.

## Tests

Run the expression parser unit tests with Node.js 22 or later:

```bash
node --test
```

The tests cover operator precedence, associativity, unary signs, decimals, whitespace, division by zero, malformed input, and numeric overflow.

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
├── calculator-core.mjs
├── index.html
├── main.js
├── package.json
├── style.css
└── tests/
    └── calculator-core.test.mjs
```

## Continuous Integration

GitHub Actions checks JavaScript syntax and runs the arithmetic parser tests on pull requests and pushes to `main`.

The tests target the pure calculation engine. Browser interaction, theme persistence, and visual behavior still need manual browser verification.
