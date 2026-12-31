class Solution {
    /**
     * @param {number[]} nums
     * @param {number} target
     * @return {number[]}
     */
    twoSum(nums, target) {
        const numSet = {}

        for (let i = 0; i < nums.length; i++) {
            const diff = target - nums[i]
            if (diff in numSet) {
                return [numSet[diff], i]
            }
            numSet[nums[i]] = i
        }

        return []
    }
}
