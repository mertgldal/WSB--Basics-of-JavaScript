function transformRecords(users) {
  return users
    .filter(u => u.active)
    .map(u => u.name.toUpperCase())
    .sort();
}

const users = [
  { id: 1, name: "Bob", active: false },
  { id: 2, name: "Alice", active: true }
];
console.log(transformRecords(users)); // ["ALICE"]