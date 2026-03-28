import { Tree, prettyPrint } from './bst.js';

function randomArray(size = 15, max = 99) {
  return Array.from(
    { length: size },
    () => Math.floor(Math.random() * max) + 1,
  );
}

function collectAll(tree) {
  const level = [],
    pre = [],
    inO = [],
    post = [];
  tree.levelOrderForEach((v) => level.push(v));
  tree.preOrderForEach((v) => pre.push(v));
  tree.inOrderForEach((v) => inO.push(v));
  tree.postOrderForEach((v) => post.push(v));
  return { level, pre, inO, post };
}

console.log('═══════════════════════════════════════════');
console.log('  Balanced BST  ');
console.log('═══════════════════════════════════════════\n');

// 1. Build tree from random numbers < 100
const arr = randomArray(15, 99);
console.log('Initial array:', arr);
const tree = new Tree(arr);

console.log('Initial tree:');
prettyPrint(tree.root);

// 2. Confirm balanced
console.log('Is balanced?', tree.isBalanced()); // true

// 3. Print traversals
let traversals = collectAll(tree);
console.log('── Traversals ──────────────────────────────');
console.log('Level order:', traversals.level);
console.log('Pre-order:  ', traversals.pre);
console.log('Post-order: ', traversals.post);
console.log('In-order:   ', traversals.inO);

// 4. Unbalance by inserting values > 100
const bigValues = [101, 150, 200, 250, 300, 350];
console.log('\nInserting large values:', bigValues);
bigValues.forEach((v) => tree.insert(v));

console.log('Tree after insertions:');
prettyPrint(tree.root);

// 5. Confirm unbalanced
console.log('Is balanced?', tree.isBalanced()); // false

// 6. Rebalance
tree.rebalance();
console.log('Tree after rebalance():');
prettyPrint(tree.root);

// 7. Confirm balanced again
console.log('\nIs balanced?', tree.isBalanced()); // true

// 8. Print traversals after rebalancing
traversals = collectAll(tree);
console.log('── Traversals after rebalance ──────────────');
console.log('Level order:', traversals.level);
console.log('Pre-order:  ', traversals.pre);
console.log('Post-order: ', traversals.post);
console.log('In-order:   ', traversals.inO);

console.log('═══════════════════════════════════════════');
console.log('  Demo: height / depth / includes / delete');
console.log('═══════════════════════════════════════════');

const demo = new Tree([10, 20, 30, 40, 50, 60, 70]);
prettyPrint(demo.root);
console.log('includes(40):', demo.includes(40)); // true
console.log('includes(99):', demo.includes(99)); // false
console.log('height(40):  ', demo.height(40)); // 0 (leaf)
console.log('height(20):  ', demo.height(20)); // 1
console.log('depth(40):   ', demo.depth(40)); // distance from root
demo.deleteItem(40);
console.log('After deleteItem(40):');
prettyPrint(demo.root);
console.log('includes(40):', demo.includes(40)); // false
