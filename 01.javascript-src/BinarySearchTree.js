class Node {
    constructor(value) {
        this.value = value;
        this.left = null;
        this.right = null;
    }
}

class BinarySearchTree {
    constructor() {
        this.root = null;
    }
    insert(value) {
        if (this.root) {
            let node = this.root;
            let isbranch = true;
            while (isbranch) {
                if (value > node.value) {
                    if (node.right) {
                        node = node.right;
                    } else {
                        node.right = new Node(value);
                        isbranch = false;
                    }
                } else if (value < node.value) {
                    if (node.left) {
                        node = node.left;
                    } else {
                        node.left = new Node(value);
                        isbranch = false;
                    }
                } else {
                    isbranch = false;
                }
            }
        } else {
            this.root = new Node(value);
        }
        return this;
    }
    find(value) {
        let found = false;
        if (this.root) {
            let node = this.root;
            let istraverse = true;
            while(istraverse && !found) {
                if (node.value === value) {
                    found = true;
                } else if (value > node.value) {
                    node = node.right;
                } else {
                    node = node.left;
                }
                istraverse = !!node;
            }
        }
        return found;
    }
}

const bst = new BinarySearchTree();
bst.insert(20);
bst.insert(19);
bst.insert(40);
bst.insert(5);
bst.insert(14);