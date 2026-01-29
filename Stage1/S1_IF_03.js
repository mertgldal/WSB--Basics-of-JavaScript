function normalizeName(input) {
  if (!input) return "Anonymous";
  // If input is a string, trim it
  if (typeof input === "string") return input.trim();
  return "Anonymous"; // Fallback for other truthy types not strings
}

console.log(normalizeName(""));       // Anonymous
console.log(normalizeName(null));     // Anonymous
console.log(normalizeName(" Ola "));  // "Ola"