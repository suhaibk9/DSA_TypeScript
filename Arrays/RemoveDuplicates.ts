/*
Non Decreasing - It means array can have duplicates and ar[i+1] >= ar[i]
Non Increasing - It means array can have duplicates and ar[i+1] <= ar[i]
inPlace means we cannot use extra space means we have to modify the array in place.Space complexity should be O(1)
*/
//https://leetcode.com/problems/remove-duplicates-from-sorted-array/description/
function removeDuplicates(ar: number[]): number {
  let j = 0;
  let n = ar.length;
  for (let i = 0; i < n; i++) {
    if (ar[i] !== ar[j]) {
      j++;
      ar[j] = ar[i];
    }
  }
  return j + 1;
}
