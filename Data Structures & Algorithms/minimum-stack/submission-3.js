
class Node {
    constructor(val, min){
        this.val = val;
        this.min = min;
        this.next = null;
        this.prev = null;
    }
}
class MinStack {
    constructor() {
        this.stackHead = new Node(null, Infinity);
        this.stackTop = this.stackHead;
    }

    /**
     * @param {number} val
     * @return {void}
     */
    push(val) {
        const min = Math.min(val, this.stackTop.min);
        const newNode = new Node(val, min);
        newNode.prev = this.stackTop;
        this.stackTop.next = newNode;
        this.stackTop = this.stackTop.next; 
    }

    /**
     * @return {void}
     */
    pop() {
        this.stackTop = this.stackTop.prev;
        this.stackTop.next = null;
    }

    /**
     * @return {number}
     */
    top() {
        return this.stackTop.val;
    }

    /**
     * @return {number}
     */
    getMin() {
        return this.stackTop.min;
    }
}
