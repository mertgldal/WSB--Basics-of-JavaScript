function stats(nums) {
  if (nums.length === 0) return null;
  let min = nums[0];
  let max = nums[0];
  let sum = 0;

  for (let n of nums) {
    if (n < min) min = n;
    if (n > max) max = n;
    sum += n;
  }

  return { min, max, avg: sum / nums.length };
}

console.log(stats([10, 20, 30])); // { min: 10, max: 30, avg: 20 }