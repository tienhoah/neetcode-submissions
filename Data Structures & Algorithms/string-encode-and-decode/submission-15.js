class Solution {
    /**
     * @param {string[]} strs
     * @return {string}
     */
    encode(strs) {
        let result = ''
        for (let s of strs) {
            result += `${s.length}#${s}`
        }
        return result
    }

    /**
     * @param {string} str
     * @returns {string[]}
     */
    decode(str) {
        let output = []
        let i = 0

        while (i < str.length) {
            let j = i
            while (str[j] !== '#') {
                j++
            }
            const strLen = parseInt(str.substring(i, j))
            i = j + 1
            j = i + strLen
            output.push(str.substring(i, j))
            i = j
        }

        return output
    }
}
