class Solution {
    /**
     * @param {string[]}
     * @return {string}
     */
    encode(strs) {
        let formatStr = ''
        for (const str of strs) {
            formatStr += `${str.length}#${str}`
        }
        return formatStr
    }

    /**
     * @param {string} str
     * @returns {string[]}
     */
    decode(str) {
        let res = []
        let i = 0
        while (i < str.length) {
            let j = i
            while (str[j] !== '#') {
                j++
            }
            const sLen = parseInt(str.substring(i, j))
            i = j + 1
            j = i + sLen
            res.push(str.substring(i, j))
            i = j
        }

        return res
    }
}