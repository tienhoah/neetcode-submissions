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
     * @return {number}
     */
    maxDepth(root) {
        const stack = [[root, 1]]
        let maxDepth = 0

        while (stack.length > 0) {
            const current = stack.pop()
            const [node, depth] = current

            if (node) {
                maxDepth = Math.max(maxDepth, depth)
                stack.push([node.left, depth + 1])
                stack.push([node.right, depth + 1])
            }
        }

        return maxDepth
    }
}
