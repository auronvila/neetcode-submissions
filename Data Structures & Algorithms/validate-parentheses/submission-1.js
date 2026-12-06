class Solution {
    /**
     * @param {string} s
     * @return {boolean}
     */
    isValid(s) {
        let arr = []

        for(const char of s) {
            if (char === "(" || char === "[" || char === "{"){
                arr.push(char)
            } else {
                if (arr.length < 1) {
                    return false
                }
                const topChar = arr[arr.length-1]
                if (char === ")" && topChar ==="(") {
                    arr.pop()
                } else if (char === "]" && topChar ==="[") {
                    arr.pop()
                } else if (char === "}" && topChar ==="{") {
                    arr.pop()
                } else {
                    return false
                }

            }
        }

        return arr.length === 0

    }
}
