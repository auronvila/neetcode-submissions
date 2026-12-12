class Solution {
    /**
     * @param {string} s
     * @return {boolean}
     */
    isPalindrome(s) {
        const clean = s.replace(/[^a-zA-Z0-9 ]/g, "");
        const cleanNear = clean.split(" ").join("").toLowerCase();

        for (let i = 0;i < cleanNear.length;i++) {
            if (cleanNear[i] !== cleanNear[cleanNear.length-i-1]) {
                return false
            }
        }

        return true

    }
}
