class Solution {
    /**
     * @param {number[]} customers
     * @param {number[]} grumpy
     * @param {number} minutes
     * @return {number}
     */
    maxSatisfied(customers, grumpy, minutes) {
        let window = 0;
        let maxWindow = 0;
        let satisfied = 0;
        let l = 0;
        let r = 0;
        while(r < customers.length){
            const winLen = r - l + 1;
            if(grumpy[r] == 1){
                window += customers[r];
            }
            else {
                satisfied += customers[r];
            }
            if(winLen > minutes) {
                if(grumpy[l] == 1){
                    window -= customers[l];
                }
               l += 1;
            }
            maxWindow = Math.max(window, maxWindow);
            r++;
        }

        return satisfied + maxWindow;
    }
}
