let age = 21;          
const name = "Ravi"; 
age = 22;            
console.log(name, age);

const student = {
  name: "Alex",
  age: 20,
  skills: ["HTML", "CSS", "JavaScript"]
};

console.log(student.name);
console.log(student.skills[1]);

student.age = 21;
console.log(student.age);

function isEven(n) {
  return n % 2 === 0;
}

function greet(name) {
  return `Hello, ${name}!`;
}

function largest(a,b,c) {
  return Math.max(a,b,c);
}

console.log(isEven(4));
console.log(greet("Alex"));
console.log(largest(10,25,15));

