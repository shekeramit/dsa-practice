// 18. 4Sum
// Medium
// Topics
// premium lock icon
// Companies
// Given an array nums of n integers, return an array of all the unique quadruplets [nums[a], nums[b], nums[c], nums[d]] such that:

// 0 <= a, b, c, d < n
// a, b, c, and d are distinct.
// nums[a] + nums[b] + nums[c] + nums[d] == target
// You may return the answer in any order.

 

// Example 1:

// Input: nums = [1,0,-1,0,-2,2], target = 0
// Output: [[-2,-1,1,2],[-2,0,0,2],[-1,0,0,1]]
// Example 2:

// Input: nums = [2,2,2,2,2], target = 8
// Output: [[2,2,2,2]]

var fourSum = function(nums, target) {
    const a = nums.sort((a,b) => a-b);
    const n = a.length;
    const result = [];

    for(let i=0; i<n-3; i++){
        for(let j=i+1; j<n-2; j++){
            let left = j+1;
            let right = n-1;
            
            if(i > 0 && a[i] == a[i-1]) continue;
            if(j > i+1 && a[j] == a[j-1]) continue;``

            while(left < right){
               const sum = a[i] + a[j] + a[left] + a[right];

               if(sum === target){
                result.push([a[i], a[j], a[left], a[right]])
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
    } 

    return result;
    
};

console.log(fourSum([1,0,-1,0,-2,2], 0)); // [[-2,-1,1,2],[-2,0,0,2],[-1,0,0,1]]