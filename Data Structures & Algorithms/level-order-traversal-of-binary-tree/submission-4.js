/**
 * Definition for a binary tree node.
 * class TreeNode {
 *     constructor(val = 0, left = null, right = null) {
 *         this.val = val;
 *         this.left = left;
 *         this.right = right;
 *     }
 * }
 */

class Solution {
    /**
     * @param {TreeNode} root
     * @return {number[][]}
     */
    levelOrder(root) {
        const q = new Queue()
        q.push(root)
        const output = []

        while (!q.isEmpty()) {
            const level = []

            for (let i = q.size(); i > 0; i--) {
                const node = q.pop()

                if (node) {
                    level.push(node.val)
                    q.push(node.left)
                    q.push(node.right)
                }
            }
            if (level.length) {
                output.push(level)
            }
        }

        return output
    }
}
