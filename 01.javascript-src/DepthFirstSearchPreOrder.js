class Node {
    constructor(value) {
        this.value = value;
        this.left = null;
        this.right = null;
    }
}

class Tree {
    constructor() {
        this.root = null;
    }
    traverse() {
        const r = [];
        if (this.root) {
            this.traverseNode(this.root, r);
        }
        return r;
    }
    traverseNode(node, res) {
        res.push(node.value); // allow flatten this tree model to store and recover later
        if (node.left) {
            this.traverseNode(node.left, res);
        }
        if (node.right) {
            this.traverseNode(node.right, res);
        }
    }
}

const t = new Tree();
t.root = new Node(10);
t.root.left = new Node(5);
t.root.right = new Node(15);
t.root.left.right = new Node(7);
t.root.left.left = new Node(1);
t.root.right.right = new Node(20);
t.root.right.left = new Node(13);

t.traverse();