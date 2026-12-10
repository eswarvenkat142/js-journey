const BASE_URL = "https://jsonplaceholder.typicode.com";

async function getNames(ids) {
  const promises = ids.map(async (id) => {
    const response = await fetch(`${BASE_URL}/users/${id}`);
    const user = await response.json();  // Bug 1 fixed: await response.json()
    return user.name;
  });
  return Promise.all(promises);   // Bug 2 fixed: wait for all Promises to finish
}

async function main() {
  const result = await getNames([1, 2, 3]);  // Bug 3 fixed: await getNames()
  console.log(result);
}

main();

/*
- Two awaits for Fetch -> await fetch(url) gets headers -> await response.json() reads the body
  - async inside .map() -> returns an array of Promises ([Promise, Promise]) -> wrap with Promise.all()
  - Calling async functions -> always use await (or .then) -> without it, you get Promise { <pending> }
  - Case sensitivity -> Promise.all() uses an uppercase 'P' -> lowercase promise.all throws ReferenceError
  */