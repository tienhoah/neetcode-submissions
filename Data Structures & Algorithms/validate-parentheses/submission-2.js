class Solution {
    /**
     * @param {string} s
     * @return {boolean}
     */
    isValid(s) {
        const closeMap = {
            '}': '{',
            ']': '[',
            ')': '('
        }
        const stack = []

        for (let c of s) {
            if (closeMap[c]) {
                if (stack.length > 0 && closeMap[c] === stack[stack.length - 1]) {
                    stack.pop()
                } else {
                    return false
                }
            } else {
                stack.push(c)
            }
        }

        return stack.length === 0
    }
}
