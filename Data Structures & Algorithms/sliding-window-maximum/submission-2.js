class Solution {
    /**
     * @param {number[]}
     * @param {number} k
     * @return {number[]}
     */
    maxSlidingWindow(nums, k) {

        let l = 0;
        let r = 0;
        // const heap = new MaxHeap();
        const queue = [];
        let head = 0;
        let ans = [];
        while(r < nums.length) {
            while (queue.length - head > 0 && nums[queue.at(-1)] < nums[r]){
                queue.pop()
            }
            queue.push(r);
            if(queue.length && l > queue[head]) {
                head++;
            }
            if((r + 1) >= k) {
                ans.push(nums[queue[head]]);
                l++;
            }
            r++;
        }
        return ans;
    }
}

class MaxHeap {
    constructor(){
        this.heap = [];
    }
    peek(){
        return this.heap ? this.heap[0] : null;
    }
    insert(val){
        this.heap.push(val);
        let child = this.heap.length - 1;
        while(child > 0){
            const parent = Math.floor((child - 1)/2);
            if(this.heap[parent] >= this.heap[child]){
                break;
            }
            [this.heap[parent], this.heap[child]] = [this.heap[child], this.heap[parent]];
            child = parent;
        }
    }
    pop(){
        if(!this.heap){
            return null;
        }
        const val = this.heap[0];
        this.heap[0] = this.heap.at(-1);
        this.heap.pop();
        let parent = 0
        while(true){
            const left = 2 * parent + 1;
            const right = 2 * parent + 2;
            let max = parent;
            if(left < this.heap.length && this.heap[max] < this.heap[left]){
                max = left;
            }
            if(right < this.heap.length && this.heap[max] < this.heap[right]){
                max = right;
            }
            if(max == parent){
                break;
            }
            [this.heap[max], this.heap[parent]] =  [this.heap[parent], this.heap[max]];
            parent = max;
        }
        return val;
    }
}
