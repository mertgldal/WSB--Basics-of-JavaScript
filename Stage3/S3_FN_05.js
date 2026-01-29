const atLeast = min => val => val >= min;

const nums = [10, 20, 5, 30];
const atLeast15 = nums.filter(atLeast(15));

console.log(atLeast15); // [20, 30]