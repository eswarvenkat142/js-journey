async function fetchJson(url){
  const response=await fetch(url);
  if(!response.ok){
    throw new Error(`Request failed with status ${response.status}`);
  }
  return await response.json();
}

async function getUsers(){
  return await fetchJson("https://jsonplaceholder.typicode.com/users");
}

function findUsersByEmailEnding(users,ending){
  return users.filter((user)=>user.email.endsWith(ending));
}

async function getPostCount(userId){
  const posts=await fetchJson(`https://jsonplaceholder.typicode.com/posts?userId=${userId}`);
  return posts.length;
}

async function main(){
  try{
    const users=await getUsers();

    // Task 2: Print every user as id. name - city - email
    console.log("--- All Users ---");
    users.forEach((user)=>{
      console.log(`${user.id}. ${user.name} - ${user.address.city} - ${user.email}`);
    });

    // Task 3 & 4: Filter by email ending
    console.log("\n--- Users ending with .biz ---");
    const bizUsers=findUsersByEmailEnding(users,".biz");
    bizUsers.forEach((user)=>console.log(user.name));

    console.log("\n--- Users ending with .org ---");
    const orgUsers=findUsersByEmailEnding(users,".org");
    orgUsers.forEach((user)=>console.log(user.name));

    // Task 5: Print each user's name and post count sequentially
    console.log("\n--- User Post Counts ---");
    for(const user of users){
      const count=await getPostCount(user.id);
      console.log(user.name,count);
    }
  }catch(error){
    console.log("Failed:",error.message);
  }
}

main();
