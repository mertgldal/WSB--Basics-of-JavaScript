// Compose is right-to-left
const compose = (...fns) => x => fns.reduceRight((v, f) => f(v), x);

const add1 = n => n + 1;
const double = n => n * 2;

const doubleThenAdd = compose(add1, double);
console.log(doubleThenAdd(5)); // (5*2)+1 = 11