const cart = [
  { item: "pen", price: 10, qty: 3 },
  { item: "book", price: 50, qty: 2 }
];

function cartTotal(items) {
  return items.reduce((sum, i) => sum +( i.price * i.qty),0);
}

console.log(cartTotal(cart));
console.log(cartTotal([]));