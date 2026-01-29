var myVar = "Hello";
let myLet = 42;
const myConst = true;

console.table([
  { variable: "myVar", value: myVar, type: typeof myVar },
  { variable: "myLet", value: myLet, type: typeof myLet },
  { variable: "myConst", value: myConst, type: typeof myConst },
]);