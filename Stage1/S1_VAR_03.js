const user = { name: "Ala", tags: [] };

// Mutation works
user.tags.push("admin");
user.tags.push("editor");
console.log("Mutated user object:", user);

// Reassignment fails
try {
  user = {}; 
} catch (e) {
  console.log("Error reassigning const:", e.message);
}