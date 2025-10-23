class Node {
    constructor(val) {
        this.val = val;
        this.next = null;
        this.prev = null;
    }
}

class DoublyLinkedList {
    constructor() {
        this.head = null;
        this.tail = null;
        this.length = 0;
    }
    push(val) {
        const newNode = new Node(val);
        if (this.tail) {
            const oldNode = this.tail;
            oldNode.next = newNode;
            newNode.prev = oldNode;
            this.tail = newNode;
        } else {
            this.tail = newNode;
            this.head = newNode;
        }
        this.length++;
        return this;
    }
    pop() {
        let node = null;
        if (this.tail) {
            node = this.tail;
            if (node.prev) {
                const prevNode = node.prev;
                prevNode.next = null;
                node.prev = null;
                this.tail = prevNode;
            } else {
                this.tail = null;
                this.head = null;
            }
            this.length--;
        }
        return node;
    }
    shift() {
        let oldHead = null;
        if (this.head) {
            oldHead = this.head;
            if (oldHead.next) {
                this.head = oldHead.next;
                this.head.prev = null;
                oldHead.next = null;
            } else {
                this.head = null;
                this.tail = null;
            }
            this.length--;
        }
        return oldHead;
    }
    unshift(val) {
        const newHead = new Node(val);
        if (this.head) {
            const oldHead = this.head;
            oldHead.prev = newHead;
            newHead.next = oldHead;
            this.head = newHead;
        } else {
            this.head = newHead;
            this.tail = newHead;
        }
        this.length++;
        return this;
    }
    get(pos) {
        if (pos < 0 || pos >= this.length) {
            return null;
        } else if (pos <= (this.length / 2)) {
            let rightNode = this.head
            for (let i=0; i<pos; i++) {
                rightNode = rightNode.next;
            }
            return rightNode;
        } else {
            let leftNode = this.tail;
            for (let j=(this.length - 1); j>pos; j--) {
                leftNode = leftNode.prev;
            }
            return leftNode;
        }
    }
    set(pos, val) {
        const node = this.get(pos);
        if (node) {
            node.val = val;
            return true;
        }
        return false;
    }
    insert(pos, val) {
        if (pos < 0 || pos > this.length) {
            return false;
        } else if (pos === 0) {
            this.unshift(val);
            return true;
        } else if (pos === this.length) {
            this.push(val);
            return true;
        } else {
            const newNode = new Node(val);
            const beforeNode = this.get(pos - 1);
            const afterNode = beforeNode.next;
            newNode.next = afterNode;
            newNode.prev = beforeNode;
            beforeNode.next = newNode;
            afterNode.prev = newNode;
            this.length++;
            return true;
        }
    }
    remove(pos) {
        if (pos < 0 || pos >= this.length) {
            return null;
        } else if (pos === 0) {
            return this.shift();
        } else if (pos === (this.length - 1)) {
            return this.pop();
        } else {
            const oldNode = this.get(pos);
            const beforeNode = oldNode.prev;
            const afterNode = oldNode.next;
            beforeNode.next = afterNode;
            afterNode.prev = beforeNode;
            oldNode.next = null;
            oldNode.prev = null;
            this.length--;
            return oldNode;
        }
    }
}

const list = new DoublyLinkedList();
list.push("Rogerio");
list.push("Ramos");
list.push("Pinheiro");
list.push("Castro");
list.push("Borghini");
list.push("Silva");

console.log(list.insert(3, "Castanhola"));
console.log(list.remove(4));

list;