class Solution {
    /**
     * @param {number} numCourses
     * @param {number[][]} prerequisites
     * @return {number[]}
     */
    findOrder(numCourses, prerequisites) {
        const output = []
        const preq = Array.from({length: numCourses}, () => [])
        for (const [crs, pre] of prerequisites) {
            preq[crs].push(pre)
        }

        const visit = new Set()
        const cycle = new Set()
        const dfs = (crs) => {
            if (cycle.has(crs)) {
                return false
            }

            if (visit.has(crs)) {
                return true
            }

            cycle.add(crs)
            for (const nei of preq[crs]) {
                if (!dfs(nei)) {
                    return false
                }
            }
            cycle.delete(crs)
            visit.add(crs)
            output.push(crs)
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
