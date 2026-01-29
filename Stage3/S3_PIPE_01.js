const pipe = (...fns) => x => fns.reduce((v, f) => f(v), x);

const add1 = n => n + 1;
const double = n => n * 2;

const addThenDouble = pipe(add1, double);
console.log(addThenDouble(5)); // (5+1)*2 = 12