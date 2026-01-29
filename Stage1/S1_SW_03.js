function calc(a, op, b) {
  switch (op) {
    case "+": return a + b;
    case "-": return a - b;
    case "*": return a * b;
    case "/": 
      if (b === 0) return null;
      return a / b;
    default: return null;
  }
}

console.log(calc(10, "/", 2)); // 5
console.log(calc(10, "/", 0)); // null