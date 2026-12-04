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