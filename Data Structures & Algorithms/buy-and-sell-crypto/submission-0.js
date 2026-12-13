class Solution {
    /**
     * @param {number[]} prices
     * @return {number}
     */
    maxProfit(prices) {
        let minPrice = prices[0];
        let maxProfit = 0;

        for (const price of prices) {
            console.log(price)
            if (price < minPrice) {
                minPrice = price
            }

            const calculatedProfit = price - minPrice;

            if (maxProfit < calculatedProfit) {
                maxProfit = calculatedProfit
            }
        }

        return maxProfit;
    }
}
