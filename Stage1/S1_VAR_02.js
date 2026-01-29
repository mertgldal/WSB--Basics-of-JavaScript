try {
  {
    let insideLet = "Secret";
  }
  console.log(insideLet); // This will fail
} catch (error) {
  console.log("Caught expected error with let:", error.message);
}

// Part 2: var (Function/Global Scoped)
{
  var insideVar = "Public";
}
console.log("Accessing var outside block:", insideVar); // This works

// Explanation: 'var' ignores block scopes like {} and leaks out, whereas 'let' is strictly contained within the block.