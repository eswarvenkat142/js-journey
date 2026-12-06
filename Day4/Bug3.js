function getScore(name){
  return new Promise((resolve,reject)=>{
    setTimeout(()=>{
      if(name==="Ravi"){
        resolve(90);
      }else{
        reject(new Error("No score for "+name));
      }
    },300);
  });
}

getScore("Ravi")
  .then((score)=>{
    // Fixed Bug 1: moved console.log inside .then() so it waits for the Promise to resolve
    console.log("Score is",score);
    console.log("Done");
  })
  .catch((error)=>console.log("Failed:",error.message));

getScore("Kiran")
  .then((s)=>console.log(s))
  // Fixed Bug 2: added .catch() to handle the rejected Promise without crashing
  .catch((error)=>console.log("Failed:",error.message));

/*
-> Wait for Data: Always use async data inside .then() -> reading it outside gives undefined
-> Always Catch: Every Promise chain needs .catch() -> missing it crashes Node.js
-> Error Message: Use error.message inside .catch() -> prints clean text instead of full stack trace
-> Missing Argument: Calling getScore() passes undefined -> safely caught if .catch() is attached
*/