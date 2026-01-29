const nums = [1, 2, 3, 4, 5];

const result = nums
  .filter(n => n % 2 === 0) // Evens: [2, 4]
  .map(n => n * n)          // Squares: [4, 16]
  .reduce((acc, n) => acc + n, 0); // Sum: 20

console.log(result);