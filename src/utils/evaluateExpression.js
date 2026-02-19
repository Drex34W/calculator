const OPERATORS = {
  '+': (a, b) => a + b,
  '-': (a, b) => a - b,
  '*': (a, b) => a * b,
  '/': (a, b) => b !== 0 ? a / b : NaN,
  '%': (a, b) => a % b,
  '^': (a, b) => Math.pow(a, b)
};

const FUNCTIONS = {
  'sin': (x) => Math.sin(x * Math.PI / 180),
  'cos': (x) => Math.cos(x * Math.PI / 180),
  'tan': (x) => Math.tan(x * Math.PI / 180),
  'asin': (x) => Math.asin(x) * 180 / Math.PI,
  'acos': (x) => Math.acos(x) * 180 / Math.PI,
  'atan': (x) => Math.atan(x) * 180 / Math.PI,
  'sinh': Math.sinh,
  'cosh': Math.cosh,
  'tanh': Math.tanh,
  'log': Math.log10,
  'ln': Math.log,
  'sqrt': Math.sqrt,
  'cbrt': Math.cbrt,
  'abs': Math.abs,
  'ceil': Math.ceil,
  'floor': Math.floor,
  'round': Math.round,
  'exp': Math.exp,
  'sign': Math.sign
};

const CONSTANTS = {
  'π': Math.PI,
  'pi': Math.PI,
  'e': Math.E,
  'phi': (1 + Math.sqrt(5)) / 2,
  'tau': 2 * Math.PI
};

function tokenize(expr) {
  const tokens = [];
  let i = 0;
  
  while (i < expr.length) {
    const char = expr[i];
    
    // Skip whitespace
    if (/\s/.test(char)) {
      i++;
      continue;
    }
    
    // Numbers (including decimals)
    if (/\d/.test(char) || (char === '.' && /\d/.test(expr[i + 1]))) {
      let num = '';
      while (i < expr.length && (/\d/.test(expr[i]) || expr[i] === '.')) {
        num += expr[i++];
      }
      tokens.push({ type: 'number', value: parseFloat(num) });
      continue;
    }
    
    // Operators
    if (char in OPERATORS) {
      tokens.push({ type: 'operator', value: char });
      i++;
      continue;
    }
    
    // Functions and constants (letters)
    if (/[a-zA-Z]/.test(char)) {
      let name = '';
      while (i < expr.length && /[a-zA-Z]/.test(expr[i])) {
        name += expr[i++];
      }
      
      // Check if it's a function (followed by parenthesis)
      if (expr[i] === '(') {
        tokens.push({ type: 'function', value: name });
      } else if (name in CONSTANTS) {
        tokens.push({ type: 'number', value: CONSTANTS[name] });
      }
      continue;
    }
    
    // Parentheses
    if (char === '(' || char === ')') {
      tokens.push({ type: 'paren', value: char });
      i++;
      continue;
    }
    
    // Unknown character - skip
    i++;
  }
  
  return tokens;
}

function parseTokens(tokens) {
  let pos = 0;
  
  function parseExpression() {
    let left = parseTerm();
    
    while (pos < tokens.length && (tokens[pos]?.value === '+' || tokens[pos]?.value === '-')) {
      const op = tokens[pos++].value;
      const right = parseTerm();
      left = OPERATORS[op](left, right);
    }
    
    return left;
  }
  
  function parseTerm() {
    let left = parsePower();
    
    while (pos < tokens.length && (tokens[pos]?.value === '*' || tokens[pos]?.value === '/' || tokens[pos]?.value === '%')) {
      const op = tokens[pos++].value;
      const right = parsePower();
      left = OPERATORS[op](left, right);
    }
    
    return left;
  }
  
  function parsePower() {
    let left = parseFactor();
    
    if (pos < tokens.length && tokens[pos]?.value === '^') {
      pos++;
      const right = parsePower(); // Right associative
      left = Math.pow(left, right);
    }
    
    return left;
  }
  
  function parseFactor() {
    const token = tokens[pos];
    
    if (!token) return 0;
    
    // Number
    if (token.type === 'number') {
      pos++;
      return token.value;
    }
    
    // Function
    if (token.type === 'function') {
      pos++; // consume function name
      if (tokens[pos]?.value === '(') {
        pos++; // consume '('
        const arg = parseExpression();
        if (tokens[pos]?.value === ')') {
          pos++; // consume ')'
        }
        const fn = FUNCTIONS[token.value];
        return fn ? fn(arg) : NaN;
      }
    }
    
    // Parentheses
    if (token.type === 'paren' && token.value === '(') {
      pos++; // consume '('
      const result = parseExpression();
      if (tokens[pos]?.value === ')') {
        pos++; // consume ')'
      }
      return result;
    }
    
    // Unary minus
    if (token.type === 'operator' && token.value === '-') {
      pos++;
      return -parseFactor();
    }
    
    return 0;
  }
  
  return parseExpression();
}

export function evaluateExpression(expr) {
  if (!expr) return "";
  
  try {
    let formatted = expr
      .replace(/π|pi/g, "PI")
      .replace(/√/g, "sqrt")
      .replace(/ln\(/g, "ln(")
      .replace(/log\(/g, "log(")
      .replace(/sin\(/g, "sin(")
      .replace(/cos\(/g, "cos(")
      .replace(/tan\(/g, "tan(")
      .replace(/asin\(/g, "asin(")
      .replace(/acos\(/g, "acos(")
      .replace(/atan\(/g, "atan(")
      .replace(/sinh\(/g, "sinh(")
      .replace(/cosh\(/g, "cosh(")
      .replace(/tanh\(/g, "tanh(")
      .replace(/exp\(/g, "exp(")
      .replace(/abs\(/g, "abs(")
      .replace(/cbrt\(/g, "cbrt(")
      .replace(/sign\(/g, "sign(")
      .replace(/ceil\(/g, "ceil(")
      .replace(/floor\(/g, "floor(")
      .replace(/round\(/g, "round(")
      .replace(/phi/g, "PHI")
      .replace(/tau/g, "TAU");
    
    // Use the tokenize and parse approach
    const tokens = tokenize(formatted);
    
    // Replace constant names in tokens
    for (let i = 0; i < tokens.length; i++) {
      if (tokens[i].type === 'function') {
        if (tokens[i].value === 'PI') {
          tokens[i] = { type: 'number', value: Math.PI };
        } else if (tokens[i].value === 'PHI') {
          tokens[i] = { type: 'number', value: (1 + Math.sqrt(5)) / 2 };
        } else if (tokens[i].value === 'TAU') {
          tokens[i] = { type: 'number', value: 2 * Math.PI };
        }
      }
    }
    
    const result = parseTokens(tokens);
    
    if (isNaN(result) || !isFinite(result)) {
      return "Error";
    }
    
    if (Math.abs(result) < 1e-10 && result !== 0) {
      return result.toExponential(6);
    } else if (Math.abs(result) > 1e10) {
      return result.toExponential(6);
    } else {
      const rounded = Math.round(result * 1e10) / 1e10;
      return rounded.toString();
    }
  } catch (error) {
    return "Error";
  }
}
