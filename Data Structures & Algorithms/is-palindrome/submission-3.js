class Solution {
    /**
     * @param {string} s
     * @return {boolean}
     */
    isPalindrome(s) {
        const clean = s.replace(/[^a-zA-Z0-9]/g, "").toLowerCase();

        for (let i = 0;i < clean.length;i++) {
            if (clean[i] !== clean[clean.length-i-1]) {
                return false
            }
        }

        return true

    }
}
