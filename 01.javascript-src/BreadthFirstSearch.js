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
        const q = [];
        const r = [];
        if (this.root) {
            q.push(this.root);
            while(q.length) {
                const node = q.shift();
                if (node.left) {
                    q.push(node.left);
                }
                if (node.right) {
                    q.push(node.right);
                }
                r.push(node.value);
            }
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