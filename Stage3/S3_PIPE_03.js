const pipe = (...fns) => x => fns.reduce((v, f) => f(v), x);

const trim = s => s.trim();
const lower = s => s.toLowerCase();
const normalizeSpaces = s => s.replace(/\s+/g, ' ');

const normalize = pipe(trim, lower, normalizeSpaces);
console.log(normalize("  HeLLo    WorLD  ")); // "hello world"