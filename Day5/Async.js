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

function fakeGetPosts(userId){
  return new Promise((resolve)=>{
    setTimeout(()=>{
      const userPosts=posts.filter((p)=>p.userId===userId);
      resolve(userPosts);
    },500);
  });
}

async function showUserPosts(id) {
  try {
    const user = await fakeGetUser(id);
    console.log(user.name);

    const userPosts = await fakeGetPosts(user.id);
    console.log(`${user.name} has ${userPosts.length} posts`);
  } catch (error) {
    console.log("Failed:", error.message);
  } finally {
    console.log("Done");
  }
}

showUserPosts(1);
showUserPosts(3);
showUserPosts(99);

async function getUserName(id) {
  try {
    const user = await fakeGetUser(id);
    return user.name;
  } catch (error) {
    return "Unknown user";
  }
}

const name = getUserName(1);
console.log(name);

async function test() {
  console.log("A");
  await fakeGetUser(1);
  console.log("B");
}

test();
console.log("C");

/*
- new Promise((resolve, reject)) -> Wraps old callbacks (like setTimeout) so you can use 'await'.
- resolve() vs reject() -> resolve sends data; reject triggers catch().
- try / catch -> Stops your app from crashing when a Promise fails.
- finally -> Runs no matter what (used to turn off loading spinners).
- async return -> Always returns a Promise; never store it without 'await' or '.then()'.
- await pause -> Freezes ONLY its own function; outside code keeps running (A -> C -> B).
*/