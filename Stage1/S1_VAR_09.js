function isArray(value) {
  return Array.isArray(value);
}

console.log("[] is array?", isArray([]));           // true
console.log("{} is array?", isArray({}));           // false
console.log("null is array?", isArray(null));       // false