class Solution {
    /**
     * @param {number[][]} matrix
     * @return {number[]}
     */
    spiralOrder(matrix) {
        let left = 0
        let right = matrix[0].length - 1
        let top = 0
        let bottom = matrix.length - 1
        const res = []

        while (left <= right && top <= bottom) {
            for (let i = left; i <= right; i++) {
                res.push(matrix[top][i])
            }
            top += 1

            for (let i = top; i <= bottom; i++) {
                res.push(matrix[i][right]) // Fixed
            }
            right -= 1

            if (!(left <= right && top <= bottom)) {
                break
            }

            for (let i = right; i >= left; i--) { // Fixed
                res.push(matrix[bottom][i]) // Fixed
            }
            bottom -= 1

            for (let i = bottom; i >= top; i--) { // Fixed
                res.push(matrix[i][left])
            }
            left += 1
        }
        return res
    }
}