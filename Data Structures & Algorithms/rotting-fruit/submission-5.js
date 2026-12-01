class Solution {
    /**
     * @param {number[][]} grid
     * @return {number}
     */
    orangesRotting(grid) {
        const ROWS = grid.length
        const COLS = grid[0].length
        const directions = [[1, 0], [-1, 0], [0, 1], [0, -1]]

        let fresh = 0
        let time = 0

        const q = new Queue()
        for (let r = 0; r < ROWS; r++) {
            for (let c = 0; c < COLS; c++) {
                if (grid[r][c] === 1) {
                    fresh++
                }

                if (grid[r][c] === 2) {
                    q.push([r, c])
                }
            }
        }

        while (fresh > 0 && !q.isEmpty()) {
            for (let i = q.size(); i > 0; i--) {
                const [row, col] = q.pop()
                for (const [dr, dc] of directions) {
                    const nr = dr + row
                    const nc = dc + col
                    if (
                        nr >= 0 &&
                        nc >= 0 &&
                        nr < ROWS &&
                        nc < COLS &&
                        grid[nr][nc] === 1
                    ) {
                        grid[nr][nc] = 2
                        fresh--
                        q.push([nr, nc])
                    }
                }
            }
            time++
        }

        return fresh === 0 ? time : -1
    }
}
