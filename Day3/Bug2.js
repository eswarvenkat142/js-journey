const cart = [
  { item: "pen", price: 10, qty: 3 },
  { item: "book", price: 50, qty: 2 }
];

function cartTotal(items) {
  return items.reduce((sum, i) => sum +( i.price * i.qty),0);
}

console.log(cartTotal(cart));
console.log(cartTotal([]));

/*
Q1: What did the first console.log print before the fix?
A1: "[object Object]100" — because "sum" started as the first object instead of a number.

Q2: What error did cartTotal([]) give?
A2: TypeError: Reduce of empty array with no initial value (on line 7).

Q3: What is the one root cause behind both?
A3: Missing ", 0" at the end of .reduce(). Without 0, "sum" grabs the first object (breaking math) or crashes on [].

Q4: What is the main lesson to remember?
A4: Always end .reduce() with ", 0" when summing objects.
*/