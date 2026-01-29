function countOccurrences(values) {
  const counts = {};
  for (let val of values) {
    if (counts[val]) {
      counts[val]++;
    } else {
      counts[val] = 1;
    }
  }
  return counts;
}

console.log(countOccurrences(["a", "b", "a", "c"])); // { a: 2, b: 1, c: 1 }