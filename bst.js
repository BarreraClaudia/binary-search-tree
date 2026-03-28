// ─── Node Class ───────────────────────────────────────────────────────────────

class Node {
  constructor(data) {
    this.data = data;
    this.left = null;
    this.right = null;
  }
}

// ─── Tree Class ───────────────────────────────────────────────────────────────

class Tree {
  constructor(array) {
    this.root = this.#buildTree(array);
  }

  // Sorts, deduplicates, and recursively builds a balanced BST
  #buildTree(array) {
    const sorted = [...new Set(array)].sort((a, b) => a - b);
    return this.#sortedArrayToBST(sorted, 0, sorted.length - 1);
  }

  #sortedArrayToBST(arr, start, end) {
    if (start > end) return null;
    const mid = Math.floor((start + end) / 2);
    const node = new Node(arr[mid]);
    node.left = this.#sortedArrayToBST(arr, start, mid - 1);
    node.right = this.#sortedArrayToBST(arr, mid + 1, end);
    return node;
  }

  // ── includes(value) ──────────────────────────────────────────────────────

  includes(value) {
    return this.#findNode(value) !== null;
  }

  #findNode(value, node = this.root) {
    if (node === null) return null;
    if (value === node.data) return node;
    return value < node.data
      ? this.#findNode(value, node.left)
      : this.#findNode(value, node.right);
  }

  // ── insert(value) ─────────────────────────────────────────────────────────

  insert(value) {
    this.root = this.#insertRec(value, this.root);
  }

  #insertRec(value, node) {
    if (node === null) return new Node(value);
    if (value === node.data) return node; // duplicate – do nothing
    if (value < node.data) node.left = this.#insertRec(value, node.left);
    else node.right = this.#insertRec(value, node.right);
    return node;
  }

  // ── deleteItem(value) ─────────────────────────────────────────────────────

  deleteItem(value) {
    this.root = this.#deleteRec(value, this.root);
  }

  #deleteRec(value, node) {
    if (node === null) return null; // value not found

    if (value < node.data) {
      node.left = this.#deleteRec(value, node.left);
    } else if (value > node.data) {
      node.right = this.#deleteRec(value, node.right);
    } else {
      // Node to delete found
      if (node.left === null) return node.right; // 0 or 1 child
      if (node.right === null) return node.left; // 1 child

      // 2 children: replace with in-order successor (smallest in right subtree)
      const successor = this.#minNode(node.right);
      node.data = successor.data;
      node.right = this.#deleteRec(successor.data, node.right);
    }
    return node;
  }

  #minNode(node) {
    while (node.left !== null) node = node.left;
    return node;
  }

  // ── levelOrderForEach(callback) ───────────────────────────────────────────

  levelOrderForEach(callback) {
    if (typeof callback !== 'function')
      throw new Error('A callback is required.');
    if (this.root === null) return;

    const queue = [this.root];
    while (queue.length > 0) {
      const node = queue.shift();
      callback(node.data);
      if (node.left) queue.push(node.left);
      if (node.right) queue.push(node.right);
    }
  }

  // ── inOrderForEach / preOrderForEach / postOrderForEach ──────────────────

  inOrderForEach(callback) {
    if (typeof callback !== 'function')
      throw new Error('A callback is required.');
    this.#inOrder(this.root, callback);
  }

  #inOrder(node, cb) {
    if (node === null) return;
    this.#inOrder(node.left, cb);
    cb(node.data);
    this.#inOrder(node.right, cb);
  }

  preOrderForEach(callback) {
    if (typeof callback !== 'function')
      throw new Error('A callback is required.');
    this.#preOrder(this.root, callback);
  }

  #preOrder(node, cb) {
    if (node === null) return;
    cb(node.data);
    this.#preOrder(node.left, cb);
    this.#preOrder(node.right, cb);
  }

  postOrderForEach(callback) {
    if (typeof callback !== 'function')
      throw new Error('A callback is required.');
    this.#postOrder(this.root, callback);
  }

  #postOrder(node, cb) {
    if (node === null) return;
    this.#postOrder(node.left, cb);
    this.#postOrder(node.right, cb);
    cb(node.data);
  }

  // ── height(value) ─────────────────────────────────────────────────────────
  // Number of edges on the longest path from the node to a leaf.

  height(value) {
    const node = this.#findNode(value);
    if (node === null) return undefined;
    return this.#nodeHeight(node);
  }

  #nodeHeight(node) {
    if (node === null) return -1; // -1 so edges = height(child) + 1
    return (
      1 + Math.max(this.#nodeHeight(node.left), this.#nodeHeight(node.right))
    );
  }

  // ── depth(value) ──────────────────────────────────────────────────────────
  // Number of edges from the node to the root.

  depth(value) {
    return this.#nodeDepth(value, this.root, 0);
  }

  #nodeDepth(value, node, currentDepth) {
    if (node === null) return undefined;
    if (value === node.data) return currentDepth;
    if (value < node.data)
      return this.#nodeDepth(value, node.left, currentDepth + 1);
    return this.#nodeDepth(value, node.right, currentDepth + 1);
  }

  // ── isBalanced() ──────────────────────────────────────────────────────────
  // Checks every node: |height(left) - height(right)| <= 1

  isBalanced() {
    return this.#checkBalance(this.root) !== -Infinity;
  }

  // Returns height if balanced, -Infinity if not
  #checkBalance(node) {
    if (node === null) return -1;
    const leftH = this.#checkBalance(node.left);
    if (leftH === -Infinity) return -Infinity;
    const rightH = this.#checkBalance(node.right);
    if (rightH === -Infinity) return -Infinity;
    if (Math.abs(leftH - rightH) > 1) return -Infinity;
    return 1 + Math.max(leftH, rightH);
  }

  // ── rebalance() ───────────────────────────────────────────────────────────

  rebalance() {
    const values = [];
    this.inOrderForEach((v) => values.push(v)); // already sorted
    this.root = this.#buildTree(values);
  }
}

// ─── prettyPrint helper ───────────────────────────────────────────────────────

const prettyPrint = (node, prefix = '', isLeft = true) => {
  if (node === null || node === undefined) return;
  prettyPrint(node.right, `${prefix}${isLeft ? '│   ' : '    '}`, false);
  console.log(`${prefix}${isLeft ? '└── ' : '┌── '}${node.data}`);
  prettyPrint(node.left, `${prefix}${isLeft ? '    ' : '│   '}`, true);
};

export { Tree, prettyPrint };
