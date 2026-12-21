class Solution {
    /**
     * @param {string[]} strs
     * @return {string}
     */
    encode(strs) {
        let formatStr = ''
        for (let s of strs) {
            formatStr += `${s.length}#${s}`
        }
        return formatStr
    }

    /**
     * @param {string} str
     * @returns {string[]}
     */
    decode(str) {
        let i = 0
        let res = []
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
