console.log("start");

setTimeout(()=>{
    console.log("inside timer");
},1000);

console.log("end");

console.log("A");
setTimeout(() => console.log("B"), 0);
console.log("C");

//Promises
function wait(ms) {
  return new Promise((resolve, reject) => {
    if (ms < 0) {
      reject(new Error("Time cannot be negative"));
    } else {
      setTimeout(() => resolve(`Waited ${ms} ms`), ms);
    }
  });
}

wait(500)
  .then(message => console.log(message))
  .catch(error => console.log("Failed:", error.message))
  .finally(() => console.log("Done"));

function checkAge(age){
  return new Promise((resolve,reject)=>{
    if(age>=18){
      setTimeout(()=>resolve("Allowed"),1000);
    }else{
      reject(new Error("Too young"));
    }
  });
}

checkAge(20).then((message)=>console.log(message)).catch((error)=>console.log(error.message));
checkAge(15).then((message)=>console.log(message)).catch((error)=>console.log(error.message));

/*
-> Run Order: Normal code -> Promises (.then/.catch) -> Timers (setTimeout)
-> Zero Timer: setTimeout(fn, 0) still waits until all normal code finishes
-> Promise Parts: resolve() sends success -> reject() sends error
-> Promise Handlers: .then() gets success -> .catch() gets error -> .finally() runs always
-> Error Rule: Always use new Error("msg") so error.message works
-> Callback Rule: Pass a function like (msg) => console.log(msg), never console.log(msg) directly
*/