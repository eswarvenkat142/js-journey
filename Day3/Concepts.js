const array=[4, 8, 15, 16, 23, 42];
const total=array.reduce((sum,num)=> sum+=num ,0);
console.log(total);

const largest=array.reduce((big,num)=> num>big ? num : big);
console.log(largest);

const students = [
  { name: "Ravi", marks: 72 },
  { name: "Sita", marks: 35 },
  { name: "Arun", marks: 90 }
];

const student = students.find(s => s.name === "Arun");
console.log(student ? student.marks : "student not found");

console.log(students.some(s => s.marks < 40));
console.log(students.every(s => s.marks > 30));

const stock = { apple: 5, banana: 0, mango: 12 };

for (const [fruit, count] of Object.entries(stock)) {
  console.log(`${fruit}: ${count}`);
  console.log(stock);
}

const outOfStock=Object.entries(stock).filter(([fruit,count])=> count===0).map(([fruit,count])=> fruit);
console.log(outOfStock);

/*
1. ARRAY METHODS
-> .reduce((acc, num) => ..., init) -> turns array into 1 value (always return acc if using {})
-> .find(item => condition)         -> returns FIRST matching object (or undefined if none match)
-> .filter(item => condition)       -> keeps all items where condition is true (returns new array)
-> .map(item => newValue)           -> transforms each item into a new array of the same length
-> .some(item => condition)         -> returns true if AT LEAST ONE item passes
-> .every(item => condition)        -> returns true if ALL items pass

2. OBJECT ITERATION
-> Object.keys(obj)                 -> array of keys
-> Object.values(obj)               -> array of values
-> Object.entries(obj)              -> array of [key, value] pairs for looping or chaining

3. COMMON MISTAKES TO AVOID
-> Initializing max with 0          -> fails on negative numbers; omit initial value or use -Infinity
-> Returning strings in .find()     -> non-empty strings count as true and match the wrong item
-> Using .find() to grab a property -> .find() returns the whole object; access .marks afterward

4. EDGE CASES
-> Empty array [] + .reduce()       -> crashes without initial value; pass 0 for sums or guard length
-> Empty array [] + .every()        -> safely returns true
-> Empty array [] + .some()         -> safely returns false
*/