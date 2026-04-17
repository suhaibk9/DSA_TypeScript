//https://leetcode.com/problems/remove-element/
function removeElement(nums: number[], val: number): number {
  let x = 0;
  let n = nums.length;
  for (let i = 0; i < n; i++) {
    if (nums[i] !== val) {
      nums[x++] = nums[i];
    }
  }
  return x;
}
