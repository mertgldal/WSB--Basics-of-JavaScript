// We check a variable that was never declared
const typeOfUndeclared = typeof someRandomVariableThatDoesNotExist;

console.log("Result:", typeOfUndeclared); // "undefined"
console.log("Did it crash? No.");