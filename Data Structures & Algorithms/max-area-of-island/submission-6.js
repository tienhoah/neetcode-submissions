class Solution {
    /**
     * @param {number[][]} grid
     * @return {number}
     */
    maxAreaOfIsland(grid) {
        const ROWS = grid.length
        const COLS = grid[0].length
        const visit = new Set()
        const directions = [[1,0],[-1,0],[0,1],[0,-1]]
        let area = 0

        const bfs = (r, c) => {
            const q = new Queue()
            q.push([r, c])
            visit.add(r + ',' + c)
            let res = 1

            while (!q.isEmpty()) {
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
                            !visit.has(nr + ',' + nc) &&
                            grid[nr][nc] === 1
                        ) {
                            q.push([nr, nc])
                            visit.add(nr + ',' + nc)
                            res++
                        }
                    }
                }
            }

            return res
        }

        for (let r = 0; r < ROWS; r++) {
            for (let c = 0; c < COLS; c++) {
                if (grid[r][c] === 1) {
                    area = Math.max(area, bfs(r, c))
                }
            }
        }

        return area
    }

}
