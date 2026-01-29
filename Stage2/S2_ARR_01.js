function cleanNumbers(arr) {
  const result = [];
  for (let item of arr) {
    const num = Number(item);
    if (!Number.isNaN(num)) {
      result.push(num);
    }
  }
  return result;
}

console.log(cleanNumbers([" 1 ", "x", "2"])); // [1, 2]