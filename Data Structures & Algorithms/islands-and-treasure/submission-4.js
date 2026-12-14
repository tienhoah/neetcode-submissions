class Solution {
    /**
     * @param {number[][]} grid
     */
    islandsAndTreasure(grid) {
        const ROWS = grid.length
        const COLS = grid[0].length
        const directions = [[1,0],[-1,0],[0,1],[0,-1]]

        const visit = new Set()
        const q = new Queue()

        const addRow = (r, c) => {
            if (
                r >= 0 &&
                c >= 0 &&
                r < ROWS &&
                c < COLS &&
                !visit.has(r + ',' + c) &&
                grid[r][c] !== -1
            ) {
                q.push([r, c])
                visit.add(r + ',' + c)
            }
        }

        for (let r = 0; r < ROWS; r++) {
            for (let c = 0; c < COLS; c++) {
                if (grid[r][c] === 0) {
                    q.push([r, c])
                    visit.add(r + ',' + c)
                }
            }
        }

        let dist = 0
        while (!q.isEmpty()) {
            for (let i = q.size(); i > 0; i--) {
                const [row, col] = q.pop()
                grid[row][col] = dist
                addRow(row + 1, col)
                addRow(row - 1, col)
                addRow(row, col + 1)
                addRow(row, col - 1)
            }
            dist++
        }
    }
}
