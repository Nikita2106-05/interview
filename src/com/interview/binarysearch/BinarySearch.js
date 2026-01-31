/*
Binary Search (Iterative) - JavaScript
Time Complexity: O(log n)
Space Complexity: O(1)
*/

function binarySearch(arr, target) {
  let left = 0;
  let right = arr.length - 1;

  while (left <= right) {
    let mid = Math.floor((left + right) / 2);

    if (arr[mid] === target) {
      return mid;
    } else if (arr[mid] < target) {
      left = mid + 1;
    } else {
      right = mid - 1;
    }
  }

  return -1;
}

// Example usage
const arr = [1, 3, 5, 7, 9, 11];
const target = 7;
console.log("Index:", binarySearch(arr, target));
