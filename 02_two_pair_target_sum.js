// find all unique pairs of numbers in an array that add up to a target sum
const arr = [1, 1, 2, 2, 3, 4, 5, 6, 7, 8, 8, 9];
const targetSum = 10;

const findPairs = (arr, targetSum) => {
    let result = new Set();
    let n = arr.length;
    let left = 0;
    let right = n - 1;

    while (left < right) {
        const currentSum = arr[left] + arr[right];
        if (currentSum === targetSum) {
            result.add([arr[left], arr[right]]); 
            left++;
            right--;

            while (left<n && arr[left] === arr[left-1]) left++;
            while (right>=0 && arr[right] === arr[right+1]) right--; 

        } else if (currentSum < targetSum) {
            left++;
        } else {
            right--;
        }
    }
    return Array.from(result);
}

console.log(findPairs(arr, targetSum));