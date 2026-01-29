function flatten1(arr) {
  const result = [];
  for (let item of arr) {
    if (Array.isArray(item)) {
      // spread syntax to push individual items
      result.push(...item);
    } else {
      result.push(item);
    }
  }
  return result;
}

console.log(flatten1([1, [2, 3], [4], 5])); // [1, 2, 3, 4, 5]