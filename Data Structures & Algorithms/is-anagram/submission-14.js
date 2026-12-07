class Solution {
    /**
     * @param {string} s
     * @param {string} t
     * @return {boolean}
     */
    isAnagram(s, t) {
        let obj = {}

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

        let result = true

        Object.keys(obj).forEach((key) => {
            const value = obj[key];
            console.log(key, value, "-----");
            if (Number(value) > 0) {
                result = false
            }
        });
        
        console.log(obj)

        return result

    }
}
