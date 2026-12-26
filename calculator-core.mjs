const NUMBER_TOKEN = /(?:\d+\.?\d*|\.\d+)/;
const TOKEN_PATTERN = /(?:\d+\.?\d*|\.\d+)|[+*/-]/g;

export function calculateExpression(input) {
  if (typeof input !== "string") {
    throw new TypeError("Expression must be a string.");
  }

  const expression = input.replace(/\s/g, "");
  const tokens = expression.match(TOKEN_PATTERN);

  if (
    !tokens ||
    tokens.join("") !== expression ||
    /[+*/-]$/.test(expression)
  ) {
    throw new Error("Invalid expression");
  }

  let position = 0;

  function parseFactor() {
    let sign = 1;

    while (tokens[position] === "+" || tokens[position] === "-") {
      if (tokens[position] === "-") sign *= -1;
      position += 1;
    }

    const token = tokens[position++];
    if (token === undefined || !NUMBER_TOKEN.test(token)) {
      throw new Error("Expected a number");
    }

    const value = Number(token);
    if (!Number.isFinite(value)) throw new Error("Invalid number");
    return sign * value;
  }

  function parseTerm() {
    let value = parseFactor();

    while (tokens[position] === "*" || tokens[position] === "/") {
      const operator = tokens[position++];
      const right = parseFactor();

      if (operator === "/" && right === 0) {
        throw new Error("Division by zero");
      }

      value = operator === "*" ? value * right : value / right;
    }

    return value;
  }

  function parseExpression() {
    let value = parseTerm();

    while (tokens[position] === "+" || tokens[position] === "-") {
      const operator = tokens[position++];
      const right = parseTerm();
      value = operator === "+" ? value + right : value - right;
    }

    return value;
  }

  const result = parseExpression();
  if (position !== tokens.length || !Number.isFinite(result)) {
    throw new Error("Invalid calculation");
  }

  return Number(result.toPrecision(12)).toString();
}
