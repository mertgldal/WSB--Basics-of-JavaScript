function invert(obj) {
  const result = {};
  for (let key in obj) {
    const val = obj[key];
    if (result[val]) {
      // If already exists, convert to array or push
      if (Array.isArray(result[val])) {
        result[val].push(key);
      } else {
        result[val] = [result[val], key];
      }
    } else {
      result[val] = key;
    }
  }
  return result;
}

console.log(invert({ a: "1", b: "2", c: "1" })); // { '1': ['a', 'c'], '2': 'b' }