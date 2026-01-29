const pipe = (...fns) => x => fns.reduce((v, f) => f(v), x);

const filterInvalid = arr => arr.filter(x => !Number.isNaN(Number(x)));
const toNums = arr => arr.map(Number);
const doubleAll = arr => arr.map(n => n * 2);
const sumAll = arr => arr.reduce((a, b) => a + b, 0);

const process = pipe(filterInvalid, toNums, doubleAll, sumAll);
console.log(process(["1", "bad", "2"])); // (1+2)*2 = 6? No. 1->2, 2->4. Sum 6.