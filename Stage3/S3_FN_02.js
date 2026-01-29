const people = [{name: "Bob", age: 30}, {name: "Alice", age: 25}];

people.sort((a, b) => a.age - b.age);

console.log(people); // Alice first