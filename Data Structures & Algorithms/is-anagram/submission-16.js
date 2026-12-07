class Solution {
    /**
     * @param {string} s
     * @param {string} t
     * @return {boolean}
     */
    isAnagram(s, t) {
        let obj = {}

        if(s.length !== t.length) {
            return false
        }

        for(const char of s) {
            obj[char] ? obj[char]++ : obj[char] = 1
        }

        for(const char of t) {
            if(obj[char]) {
                obj[char]--
            } else {
                return false
            }
        }


        return true

    }
}
