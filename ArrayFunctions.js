//  Find Maximum
function maxInArray(arr) {
  return arr.reduce((max, val) => (val > max ? val : max), arr[0]);
}

//  Find Minimum
function minInArray(arr) {
  return arr.reduce((min, val) => (val < min ? val : min), arr[0]);
}

//  Sum of Array
function sumOfArray(arr) {
  return arr.reduce((sum, val) => sum + val, 0);
}

//  Filter Array (custom condition)
function filterArray(arr, conditionFn) {
  return arr.filter(conditionFn);
}
