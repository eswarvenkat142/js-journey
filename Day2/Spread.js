const person={name:"srinu", age:30, city:"rajamundry"};
const {name,city}=person;
console.log(name,city);

const person2={...person, age:45};
console.log(person2);
console.log(person);

const tasks = [
  { id: 1, title: "Learn destructuring", done: true },
  { id: 2, title: "Practice spread operator", done: false },
  { id: 3, title: "Build a project", done: false }
];

function toggleTask(tasks,id){
    if(tasks.length===0) return [];
    return tasks.map((task)=>{
        if(task.id===id){
            return {...task, done:!task.done};
        }
        else{
            return task;
        }
    });
}

const updatedTasks = toggleTask(tasks, 2);

console.log("Old tasks:", tasks);
console.log("New tasks:", updatedTasks);

/*
- { a, b } = obj         -> Pull values out of an object cleanly.
- { ...obj, key: val }   -> Clone an object and update one property safely.
- !value                 -> Flips true to false (or false to true).
*/