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

function makeCounter(){
    let count=0;
    return function(){
        count+=1;
        return count;
    }
}

const counter=makeCounter();
const counter2=makeCounter();
console.log(counter());
console.log(counter());
console.log(counter2());
console.log(counter2());

function makeGreeter(greeting) {
  return function(name) {
    return greeting + ", " + name;
  };
}

const sayHello = makeGreeter("Hello");
console.log(sayHello("Ravi"));
console.log(makeGreeter("Namaste")("Eswar"));

function createIdGenerator(startFrom = 0) {
  let count = startFrom;
  return function () {
    count += 1;
    return count;
  };
}

const getNextId = createIdGenerator();

const tasks=[
    {id:1, title:"learn basics of js", done:false},
    {id:2, title:"do one leetcode problem", done:false},
    {id:3, title:"solve one aptitude question", done:false}
];

for(let i=0;i<tasks.length;i++){
    console.log(tasks[i]);
}

function addTask(title){
    const newTask={id:getNextId, title:title, done:false};
    tasks.push(newTask);
}

addTask("revice today topics");
function completedTask(id){
    for(let i=0;i<tasks.length;i++){
        if(id===tasks[i].id){
            tasks[i].done=true;
            break;
        }
    }
}

completedTask(1);
completedTask(3);
const pendings=tasks.filter(task => !task.done);
console.log(pendings);

const titles = tasks.map(task => task.title);
console.log(titles);