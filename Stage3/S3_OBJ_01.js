function get(obj, path, fallback) {
  const keys = path.split(".");
  let current = obj;
  
  for (let key of keys) {
    if (current && current[key] !== undefined) {
      current = current[key];
    } else {
      return fallback;
    }
  }
  return current;
}

const config = { a: { b: { c: 42 } } };
console.log(get(config, "a.b.c", 0)); // 42
console.log(get(config, "a.x.y", 0)); // 0