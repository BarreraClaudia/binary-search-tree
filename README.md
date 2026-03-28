# Binary Search Tree

A JavaScript implementation of a balanced Binary Search Tree (BST).

## Features

- Builds a balanced BST from any unsorted array — duplicates removed automatically
- Insert and delete nodes while preserving the BST property
- Four tree traversal methods: level-order, in-order, pre-order, and post-order
- Height and depth lookup for any value in the tree
- Balance check that inspects every node, not just the root
- One-call rebalancing via `rebalance()`
- Clean public API backed by private implementation methods using JavaScript's `#` syntax
- Visual tree logging via `prettyPrint()`

## Files

- `bst.js` — `Node` and `Tree` classes with all BST logic
- `driver.js` — demo script that exercises the full API

## Usage

```bash
node driver.js
```

> Requires Node.js

## API

### `new Tree(array)`

Creates a balanced BST from an array of numbers. Duplicates are automatically removed and the array is sorted before building.

```js
const tree = new Tree([5, 3, 8, 1, 4, 7, 9]);
```

---

### `insert(value)`

Inserts a new value into the tree while preserving the BST property. Does nothing if the value already exists.

```js
tree.insert(6);
```

---

### `deleteItem(value)`

Removes a value from the tree. Handles all cases: leaf node, one child, and two children (uses in-order successor). Does nothing if the value isn't found.

```js
tree.deleteItem(3);
```

---

### `includes(value)`

Returns `true` if the value exists in the tree, `false` otherwise.

```js
tree.includes(8); // true
tree.includes(99); // false
```

---

### `height(value)`

Returns the height of the node containing the given value — the number of edges on the longest path from that node down to a leaf. Returns `undefined` if the value isn't in the tree.

```js
tree.height(5); // e.g. 2
```

---

### `depth(value)`

Returns the depth of the node containing the given value — the number of edges from that node up to the root. Returns `undefined` if the value isn't in the tree.

```js
tree.depth(5); // 0 (root)
tree.depth(9); // 2
```

---

### `levelOrderForEach(callback)`

Traverses the tree in **breadth-first** (level) order and calls the callback with each value. Throws an error if no callback is provided.

```js
tree.levelOrderForEach((v) => console.log(v));
```

---

### `inOrderForEach(callback)`

Traverses **left → root → right** (depth-first). Produces values in sorted ascending order. Throws an error if no callback is provided.

```js
tree.inOrderForEach((v) => console.log(v));
```

---

### `preOrderForEach(callback)`

Traverses **root → left → right** (depth-first). Throws an error if no callback is provided.

```js
tree.preOrderForEach((v) => console.log(v));
```

---

### `postOrderForEach(callback)`

Traverses **left → right → root** (depth-first). Throws an error if no callback is provided.

```js
tree.postOrderForEach((v) => console.log(v));
```

---

### `isBalanced()`

Returns `true` if the tree is balanced — meaning every node's left and right subtrees differ in height by no more than 1. Checks every node, not just the root.

```js
tree.isBalanced(); // true
```

---

### `rebalance()`

Rebalances an unbalanced tree by collecting all values via in-order traversal and rebuilding the tree from scratch.

```js
tree.rebalance();
```

---

### `prettyPrint(node)`

A utility function (exported from `bst.js`) that logs the tree structure to the console in a readable format.

```js
import { prettyPrint } from './bst.js';
prettyPrint(tree.root);
```

```
│       ┌── 9
│   ┌── 8
└── 5
    │   ┌── 4
    └── 3
        └── 1
```
