class Solution {
    /**
     * @param {number[]} nums
     * @param {number} k
     * @return {number[]}
     */
    topKFrequent(nums, k) {
        const output = []

        const count = {}
        for (const num of nums) {
            count[num] = (count[num] || 0) + 1
        }

        const freq = Array.from({length: nums.length + 1}, () => [])
        for (const n in count) {
            freq[count[n]].push(parseInt(n))
        }

        for (let i = freq.length - 1; i >= 0; i--) {
            for (const num of freq[i]) {
                output.push(num)
                if (output.length === k) {
                    return output
                }
            }
        }
    }
}
