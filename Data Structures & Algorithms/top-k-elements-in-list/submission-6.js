class Solution {
    /**
     * @param {number[]} nums
     * @param {number} k
     * @return {number[]}
     */
    topKFrequent(nums, k) {
        const count = {}
        for (let num of nums) {
            count[num] = (count[num] || 0) + 1
        }

        const freq = Array.from({length: nums.length + 1}, () => [])
        for (const key in count) {
            freq[count[key]].push(parseInt(key))
        }

        const output = []
        for (let i = freq.length - 1; i >= 0; i--) {
            for (let num of freq[i]) {
                output.push(num)
                if (output.length === k) {
                    return output
                }
            }
        }

    }
}
