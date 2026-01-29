const pipe = (...fns) => x => fns.reduce((v, f) => f(v), x);

// Input: "INFO: user=42"
const parse = line => {
  const [level, content] = line.split(": ");
  return { level, content };
};
const filterInfo = logs => logs.filter(l => l.level === "INFO");
const extractIds = logs => logs.map(l => l.content.split("=")[1]);

const processLogs = pipe(
  lines => lines.map(parse),
  filterInfo,
  extractIds
);

const logs = ["INFO: user=42", "ERROR: fail", "INFO: user=99"];
console.log(processLogs(logs)); // ["42", "99"]