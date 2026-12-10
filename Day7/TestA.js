const a = { n: 1 };
const b = a;
b.n = 2;
console.log("Q1:", a.n);

function make() {
  let c = 0;
  return () => {
    c += 1;
    return c;
  };
}
const x = make();
const y = make();
x();
x();
console.log("Q2:", x(), y());

const r = [5, 10, 15].reduce((s, n) => s + n);
console.log("Q3:", r);

async function f() {
  return 5;
}
console.log("Q4:", f());

const t = [1, 2, 3].map((n) => n * 2).filter((n) => n > 2);
console.log("Q5:", t);

const p = { name: "A", age: 20 };
const q = { ...p, age: 21 };
console.log("Q6:", p.age, q.age);

/*
 - Object Copy -> const b = a shares memory; use { ...a } to clone safely
  - Closures -> inner functions keep outer variables alive in a private "backpack"
  - .reduce() -> always pass an initial value (0 or {}) -> empty [] without one throws TypeError
  - .filter() vs .map() -> filter keeps matching items; map transforms each item's shape
  - Object Comparison -> max > item is always false -> compare properties like item.price > max.price
  - async / await -> async wraps return values in a Promise -> use await (or Promise.all for arrays) to unwrap
  - Fetch API -> await both fetch() AND response.json() -> watch capitalization on Promise.all()

  EXPECTED OUTPUT
-> Q1: 2
-> Q2: 3 1
-> Q3: 30
-> Q4: Promise { 5 } (Node.js display)
-> Q5: [4, 6]
-> Q6: 20 21
*/