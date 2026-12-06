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

fakeGetUser(2)
  .then((user)=>console.log(user.name))
  .catch((error)=>console.log("Failed:",error.message))
  .finally(()=>console.log("Done"));

fakeGetUser(99)
  .then((user)=>console.log(user.name))
  .catch((error)=>console.log("Failed:",error.message));

fakeGetPosts(1)
  .then((userPosts)=>{
    if(userPosts.length===0){
      console.log("No posts found");
    }else{
      userPosts.forEach((p)=>console.log(p.title));
    }
  });

fakeGetPosts(3)
  .then((userPosts)=>{
    if(userPosts.length===0){
      console.log("No posts found");
    }else{
      userPosts.forEach((p)=>console.log(p.title));
    }
  });

  /*
  -> Empty vs Error: No posts = resolve([]) (valid) -> Missing user = reject(new Error) (failure)
-> Find vs Filter: .find() returns one object or undefined -> .filter() always returns an array
-> Strict Match (===): "2" !== 2 -> wrong data type fails lookup and rejects
-> Parallel Calls: Calling two async functions together starts both timers at the same time
-> Check Empty Array: Use array.length === 0 to print a clean fallback message
*/