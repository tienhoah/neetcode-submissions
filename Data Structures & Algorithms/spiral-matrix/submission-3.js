class Solution {
    /**
     * @param {number[][]} matrix
     * @return {number[]}
     */
    spiralOrder(matrix) {
        let l = 0
        let t = 0
        let r = matrix[0].length - 1
        let b = matrix.length - 1

        const output = []

        while (l <= r && t <= b) {
            for (let i = l; i <= r; i++) {
                output.push(matrix[t][i])
            }
            t+=1

            for (let i = t; i <= b; i++) {
                output.push(matrix[i][r])
            }
            r-=1

            if (!(l <= r && t <= b)) {
                break
            }

            for (let i = r; i >= l; i--) {
                output.push(matrix[b][i])
            }
            b-=1

            for (let i = b; i >= t; i--) {
                output.push(matrix[i][l])
            }
            l+=1
        }

        return output
    }
}
