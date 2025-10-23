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
            const helper = (node, result) => {
                if (node.left) {
                    helper(node.left, result);
                }
                if (node.right) {
                    helper(node.right, result);
                }
                result.push(node.value)
            }
            helper(this.root, r);
        }
        return r;
    }
}

const t = new Tree();
t.root = new Node(10);
t.root.left = new Node(1);
t.root.right = new Node(15);
t.root.left.right = new Node(80);
t.root.left.left = new Node(18);
t.root.right.right = new Node(99);
t.root.right.left = new Node(40);

t.traverse();