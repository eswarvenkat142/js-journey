const users=[
  {id:1,name:"Ravi"},
  {id:2,name:"Sita"},
  {id:3,name:"Arun"}
];
const posts=[
  {userId:1,title:"My first post"},
  {userId:1,title:"Learning JS"},
  {userId:2,title:"Hello world"}
];

function fakeGetUser(id){
  return new Promise((resolve,reject)=>{
    setTimeout(()=>{
      const user=users.find((u)=>u.id===id);
      if(user){
        resolve(user);
      }else{
        reject(new Error("User not found"));
      }
    },500);
  });
}

async function runSequential(){
    console.time("sequential");

    const a=await fakeGetUser(1);
    const b=await fakeGetUser(2);
    const c=await fakeGetUser(3);

    console.log(a.name,b.name,c.name);
    console.timeEnd("sequential");
}

runSequential();

async function runParallel() {
  console.time("parallel");

  const [a, b, c] = await Promise.all([
    fakeGetUser(1),
    fakeGetUser(2),
    fakeGetUser(3)
  ]);

  console.log(a.name, b.name, c.name);
  console.timeEnd("parallel");
}

runParallel();

async function runwithMap() {
  const ids =[1,2,3];

  const fetchedUsers = await Promise.all(ids.map((id) => fakeGetUser(id)));
  const names = fetchedUsers.map((user) => user.name);

  console.log(names);
}

runwithMap();

async function runWithFailure() {
  try {
    const [a, b, c] = await Promise.all([
      fakeGetUser(1),
      fakeGetUser(99),
      fakeGetUser(3)
    ]);

    console.log(a.name, b.name, c.name);
  } catch (error) {
    console.log("Caught error:", error.message);
  }
}

runWithFailure();

//FETCH

async function createPost() {
  const response = await fetch("https://jsonplaceholder.typicode.com/posts", {
    method: "POST",
    headers: {
      "Content-Type": "application/json"
    },
    body: JSON.stringify({
      title: "Learning Fetch",
      body: "Making my first POST request",
      userId: 1
    })
  });

  console.log("Status:", response.status);
  const data = await response.json();
  console.log("Data:", data);
}

createPost();

async function createPostWithoutStringify() {
  const response = await fetch("https://jsonplaceholder.typicode.com/posts", {
    method: "POST",
    headers: {
      "Content-Type": "application/json"
    },
    body: {
      title: "Learning Fetch",
      body: "Making my first POST request",
      userId: 1
    }
  });

  console.log("Case 1 Status:", response.status);
  console.log("Case 1 Data:", await response.json());
}

async function createPostWithoutHeaders() {
  const response = await fetch("https://jsonplaceholder.typicode.com/posts", {
    method: "POST",
    body: JSON.stringify({
      title: "Learning Fetch",
      body: "Making my first POST request",
      userId: 1
    })
  });

  console.log("Case 2 Status:", response.status);
  console.log("Case 2 Data:", await response.json());
}

//createPostWithoutStringify();
createPostWithoutHeaders();

async function createAndFetchPost() {
  const postRes = await fetch("https://jsonplaceholder.typicode.com/posts", {
    method: "POST",
    headers: {
      "Content-Type": "application/json"
    },
    body: JSON.stringify({
      title: "Learning Fetch",
      body: "Making my first POST request",
      userId: 1
    })
  });

  const createdPost = await postRes.json();
  console.log("POST Status:", postRes.status, "Created ID:", createdPost.id);

  const getRes = await fetch("https://jsonplaceholder.typicode.com/posts/101");
  console.log("GET Status:", getRes.status);
  console.log("GET Data:", await getRes.json());
}

createAndFetchPost();

/*
PROMISES
-> resolve() = operation successful
-> reject() = operation failed
-> await = wait for a Promise result
-> async = function that returns a Promise

PROMISE.ALL()
-> Promise.all([p1, p2, p3]) = run independent tasks together
-> Results follow input order, not completion order
-> One rejection makes Promise.all() reject
-> Other tasks are NOT automatically cancelled

SEQUENTIAL vs PARALLEL
-> Sequential = await one task, then start the next
-> Parallel = start independent tasks together
-> Use sequential when the next task depends on the previous result

MAP()
-> ids.map(id => fakeGetUser(id)) = creates an array of Promises
-> Promise.all() = waits for all those Promises
-> results.map(user => user.name) = extracts names

FETCH GET
-> fetch(url) = request data
-> response.ok = checks HTTP success (status 200-299)
-> response.json() = converts response JSON into a JS value

FETCH POST
-> method: "POST" = send/create data
-> headers = tell the server the data format
-> "Content-Type": "application/json" = sending JSON
-> JSON.stringify(data) = JS object to JSON text
-> body = data sent to the server

ERROR HANDLING
-> try = code that may fail
-> catch = handles rejected Promises and thrown errors
-> fetch() does NOT automatically reject for HTTP 404 or 500
-> Check response.ok and throw an error when it is false

COMMON MISTAKES
-> Do not pass a plain JS object directly as fetch body
-> Use JSON.stringify(data) for JSON requests
-> Do not forget Content-Type when sending JSON
-> Do not use Promise.all() for dependent tasks
-> Do not assume fetch() rejects for HTTP errors

EDGE CASES
-> Promise.all([]) = resolves with an empty array
-> One rejected Promise = entire Promise.all() rejects
-> Network failure = fetch rejects and catch handles it
-> HTTP error = fetch usually resolves; response.ok is false
-> JSONPlaceholder simulates POST; it does not permanently save data
*/