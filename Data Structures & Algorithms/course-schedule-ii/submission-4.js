class Solution {
    /**
     * @param {number} numCourses
     * @param {number[][]} prerequisites
     * @return {number[]}
     */
    findOrder(numCourses, prerequisites) {
        const output = []
        const pres = Array.from({length: numCourses}, () => [])
        for (const [crs, pre] of prerequisites) {
            pres[crs].push(pre)
        }

        const visit = new Set()
        const cycle = new Set()
        const dfs = (node) => {
            if (cycle.has(node)) {
                return false
            }
            if (visit.has(node)) {
                return true
            }

            cycle.add(node)
            for (const pre of pres[node]) {
                if (!dfs(pre)) {
                    return false
                }
            }
            cycle.delete(node)
            visit.add(node)
            output.push(node)
            return true
        }

        for (let i = 0; i < numCourses; i++) {
            if (!dfs(i)) {
                return []
            }
        }

        return output
    }
}
