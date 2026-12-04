class Solution {
    /**
     * @param {number[]} nums
     * @param {number} target
     * @return {number[]}
     */
    twoSum(nums, target) {
        const numMap = {}

        for (let i = 0; i < nums.length; i++) {
            const diff = target - nums[i]
            if (diff in numMap) {
                return [numMap[diff], i]
            }
            numMap[nums[i]] = i
        }
        return []
    }
}
