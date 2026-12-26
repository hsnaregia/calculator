const display = document.getElementById('show');
const themeToggle = document.getElementById('theme_tog');
const themeButton = document.getElementById('change');

function appendNumber(value) {
  const current = display.textContent;
  if (current === 'Error') display.textContent = '';
  if (display.textContent === '0') display.textContent = value;
  else display.textContent += value;
}

function appendDecimal() {
  const expression = display.textContent;
  const currentNumber = expression.split(/[+*/-]/).pop();
  if (currentNumber.includes('.')) return;
  display.textContent += currentNumber ? '.' : '0.';
}

function appendOperator(operator) {
  const expression = display.textContent;
  if (!expression) {
    if (operator === '-') display.textContent = '-';
    return;
  }

  if (/[+*/-]$/.test(expression)) {
    const previous = expression.at(-2);
    if (operator === '-' && !/[+*/-]/.test(previous || '')) {
      display.textContent += '-';
      return;
    }
    display.textContent = expression.slice(0, -1) + operator;
    return;
  }

  display.textContent += operator;
}

function toggleSign() {
  let expression = display.textContent;
  if (expression === 'Error') expression = '';

  const match = expression.match(/(\d*\.?\d+)$/);
  if (!match) {
    if (!expression) display.textContent = '-';
    else if (/[+*/-]$/.test(expression)) display.textContent += '-';
    return;
  }

  const start = match.index;
  const previous = expression[start - 1];
  const beforePrevious = expression[start - 2];
  const hasUnaryMinus =
    previous === '-' &&
    (start === 1 || /[+*/-]/.test(beforePrevious || ''));

  display.textContent = hasUnaryMinus
    ? expression.slice(0, start - 1) + match[0]
    : expression.slice(0, start) + '-' + match[0];
}

function applyPercent() {
  const expression = display.textContent;
  const match = expression.match(/(-?\d*\.?\d+)$/);
  if (!match) return;
  const start = match.index;
  const value = Number(match[0]);
  display.textContent = expression.slice(0, start) + String(value / 100);
}

function calculate(expression) {
  const tokens = expression.match(/\d*\.?\d+|[+*/-]/g);
  if (!tokens || tokens.join('') !== expression || /[+*/-]$/.test(expression)) {
    throw new Error('Invalid expression');
  }

  let position = 0;

  function parseFactor() {
    let sign = 1;
    while (tokens[position] === '+' || tokens[position] === '-') {
      if (tokens[position] === '-') sign *= -1;
      position += 1;
    }

    const token = tokens[position++];
    if (token === undefined || !/^\d*\.?\d+$/.test(token)) {
      throw new Error('Expected a number');
    }
    return sign * Number(token);
  }

  function parseTerm() {
    let value = parseFactor();
    while (tokens[position] === '*' || tokens[position] === '/') {
      const operator = tokens[position++];
      const right = parseFactor();
      if (operator === '/' && right === 0) throw new Error('Division by zero');
      value = operator === '*' ? value * right : value / right;
    }
    return value;
  }

  function parseExpression() {
    let value = parseTerm();
    while (tokens[position] === '+' || tokens[position] === '-') {
      const operator = tokens[position++];
      const right = parseTerm();
      value = operator === '+' ? value + right : value - right;
    }
    return value;
  }

  const result = parseExpression();
  if (position !== tokens.length || !Number.isFinite(result)) {
    throw new Error('Invalid calculation');
  }
  return Number(result.toPrecision(12)).toString();
}

function calculateResult() {
  try {
    display.textContent = calculate(display.textContent.replace(/\s/g, ''));
  } catch (error) {
    display.textContent = 'Error';
  }
}

function clearAll() {
  display.textContent = '';
}

function changeColor() {
  const color = Math.floor(Math.random() * 6) + 1;
  document.documentElement.setAttribute('data-theme', `color${color}`);
  localStorage.setItem('theme', `color${color}`);
}

function setTheme(theme) {
  document.documentElement.setAttribute('data-theme', theme);
  localStorage.setItem('theme', theme);
}

const storedTheme = localStorage.getItem('theme') ||
  (window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light');
document.documentElement.setAttribute('data-theme', storedTheme);

themeToggle.addEventListener('click', () => {
  const current = document.documentElement.getAttribute('data-theme');
  setTheme(current === 'light' ? 'dark' : 'light');
});

themeButton.addEventListener('click', changeColor);

document.querySelectorAll('.func-btn').forEach((button) => {
  button.addEventListener('click', () => {
    const value = button.textContent.trim();

    if (/^\d$/.test(value)) appendNumber(value);
    else if (value === '.') appendDecimal();
    else if (['+', '-', '*', '/'].includes(value)) appendOperator(value);
    else if (value === 'AC') clearAll();
    else if (value === 'Neg') toggleSign();
    else if (value === '%') applyPercent();
    else if (value === '=') calculateResult();
  });
});

document.addEventListener('keydown', (event) => {
  if (/^\d$/.test(event.key)) appendNumber(event.key);
  else if (event.key === '.') appendDecimal();
  else if (['+', '-', '*', '/'].includes(event.key)) appendOperator(event.key);
  else if (event.key === 'Enter' || event.key === '=') calculateResult();
  else if (event.key === 'Escape') clearAll();
  else if (event.key === 'Backspace') display.textContent = display.textContent.slice(0, -1);
});
