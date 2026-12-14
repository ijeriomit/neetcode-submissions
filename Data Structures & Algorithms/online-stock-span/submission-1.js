class StockSpanner {
    constructor() {
        this.prices = [];
    }

    /**
     * @param {number} price
     * @return {number}
     */
    next(price) {
        let end = this.prices.length - 1;
        while(price >= this.prices[end]){
            end--;
        }
        const span = this.prices.length - end;
        this.prices.push(price);

        return span;
    }
}

/**
 * Your StockSpanner object will be instantiated and called as such:
 * var obj = new StockSpanner()
 * var param_1 = obj.next(price)
 */
