// Given an integer array nums, return all the triplets [nums[i], nums[j], nums[k]] such that i != j, i != k, and j != k, and nums[i] + nums[j] + nums[k] == 0.

// Notice that the solution set must not contain duplicate triplets.

// Example 1:

// Input: nums = [-1,0,1,2,-1,-4]
// Output: [[-1,-1,2],[-1,0,1]]
// Explanation: 
// nums[0] + nums[1] + nums[2] = (-1) + 0 + 1 = 0.
// nums[1] + nums[2] + nums[4] = 0 + 1 + (-1) = 0.
// nums[0] + nums[3] + nums[4] = (-1) + 2 + (-1) = 0.
// The distinct triplets are [-1,0,1] and [-1,-1,2].
// Notice that the order of the output and the order of the triplets does not matter.
// Example 2:

// Input: nums = [0,1,1]
// Output: []
// Explanation: The only possible triplet does not sum up to 0.
// Example 3:

// Input: nums = [0,0,0]
// Output: [[0,0,0]]
// Explanation: The only possible triplet sums up to 0.


/**
 * @param {number[]} nums
 * @return {number[][]}
 */
var threeSum = function(nums) {

    const a = nums.sort((a,b) => a-b);
    const n = a.length;
    let result = new Set();

    for(let i = 0; i < n-2; i++){

        if(i>0 && a[i] == a[i-1]) continue;

        let target = -1 * a[i];
        let left = i+1;
        let right = n-1;

        while(left < right){
            const sum = a[left] + a[right];
            if(sum === target){
                result.add([a[i],a[left],a[right]]);
                left++;
                right--;

                while(left < n && a[left] === a[left-1]) left++;
                while(right >= 0 && a[right] === a[right+1]) right--;
            }else if(sum < target){
                left++;
            }else{
                right--;
            }
        }
    }
    return Array.from(result);
    
};

console.log(threeSum([-1,0,1,2,-1,-4])); // [[-1,-1,2],[-1,0,1]]