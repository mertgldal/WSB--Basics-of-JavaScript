const pipeSafe = (...fns) => initialVal => {
  try {
    const result = fns.reduce((v, f) => f(v), initialVal);
    return { ok: true, value: result };
  } catch (e) {
    return { ok: false, error: e.message };
  }
};

const safeFn = n => n + 1;
const riskyFn = n => { 
  if (n > 10) throw new Error("Too big"); 
  return n; 
};

const run = pipeSafe(safeFn, riskyFn);
console.log(run(5));  // { ok: true, value: 6 }
console.log(run(20)); // { ok: false, error: "Too big" }