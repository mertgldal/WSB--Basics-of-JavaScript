function sumUntil(nums, threshold) {
  let sum = 0;
  for (let n of nums) {
    if (sum + n > threshold) break;
    sum += n;
  }
  return sum;
}

console.log(sumUntil([10, 20, 30], 25)); // 10 (Adding 20 would exceed 25)
// OR if problem means "stop immediately when sum exceeds":
// interpretation: add until next one breaks it.
// result: 10.