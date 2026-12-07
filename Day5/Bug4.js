async function getTitle(id) {
    const response = await fetch(`https://jsonplaceholder.typicode.com/todos/${id}`);
    const data = await response.json(); // 1. Unwrap the JSON Promise (added await)
    return data.title;
}

// 2. Unwrap the Promise returned by getTitle()(.then added or await)
getTitle(1).then(title => console.log(title)).catch((error) => console.log("Failed:", error.message));

/*
 - async -> unlocks await; ALWAYS returns a Promise
  - await -> pauses only that function; need 2 awaits for fetch (response + response.json())
  - Helper -> throw inside helper, catch once in main()
  - Mistakes -> missing await (logs pending Promise) | missing response.ok (404 skips catch) | await in forEach (use for...of)
  - Edge cases -> .invalid domain = network reject | /users/9999 = 404 throw | ?userId=9999 = 200 OK with []
  */