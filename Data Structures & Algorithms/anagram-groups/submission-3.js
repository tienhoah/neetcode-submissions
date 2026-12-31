class Solution {
    /**
     * @param {string[]} strs
     * @return {string[][]}
     */
    groupAnagrams(strs) {
        const output = {}

        for (const s of strs) {
            const countS = new Array(26).fill(0)
            for (const c of s) {
                countS[c.charCodeAt(0) - 'a'.charCodeAt(0)]++
            }
            const key = countS.join(',')
            if (!output[key]) {
                output[key] = []
            }
            output[key].push(s)
        }

        return Object.values(output)
    }
}
