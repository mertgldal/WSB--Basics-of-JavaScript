function unique(values) {
  const result = [];
  for (let val of values) {
    if (!result.includes(val)) {
      result.push(val);
    }
  }
  return result;
}

console.log(unique([1, 2, 2, 3, 1])); // [1, 2, 3]