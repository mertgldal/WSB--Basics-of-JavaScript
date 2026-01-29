function typeLabel(value) {
  if (value === null) return "null";
  return typeof value;
}

// Tests
console.log(typeLabel(null));       // "null"
console.log(typeLabel(undefined));  // "undefined"
console.log(typeLabel(42));         // "number"
console.log(typeLabel("42"));       // "string"
console.log(typeLabel([]));         // "object"