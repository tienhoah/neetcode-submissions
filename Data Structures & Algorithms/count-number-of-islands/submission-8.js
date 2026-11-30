class Solution {
    /**
     * @param {character[][]} grid
     * @return {number}
     */
    numIslands(grid) {
        const directions = [[1,0], [-1,0], [0,1], [0,-1]]
        const ROWS = grid.length
        const COLS = grid[0].length
        let islands = 0

        const bfs = (r, c) => {
            grid[r][c] = '0'

            for (const [dr, dc] of directions) {
                const nr = dr + r
                const nc = dc + c
                if (
                    nr >= 0 &&
                    nc >= 0 &&
                    nr < ROWS &&
                    nc < COLS &&
                    grid[nr][nc] === '1'
                ) {
                    bfs(nr, nc)
                }
            }
        }

        for (let r = 0; r < ROWS; r++) {
            for (let c = 0; c < COLS; c++) {
                if (grid[r][c] === '1') {
                    bfs(r, c)
                    islands++
                }
            }
        }

        return islands
    }
}
