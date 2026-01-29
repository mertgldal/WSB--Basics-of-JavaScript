const mapValues = (obj, fn) => {
  const result = {};
  Object.keys(obj).forEach(key => {
    result[key] = fn(obj[key]);
  });
  return result;
};

console.log(mapValues({ a: 1, b: 2 }, n => n * 2)); // { a: 2, b: 4 }