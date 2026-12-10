const BASE_URL = "https://jsonplaceholder.typicode.com";

// 1. Helper to GET data from any URL
async function fetchJson(url) {
  const response = await fetch(url);
  if (!response.ok) {
    throw new Error(`Request failed with status ${response.status}`);
  }
  return response.json();
}

// 2. Helper to POST (send) data to any URL
async function postJson(url, data) {
  const response = await fetch(url, {
    method: "POST",
    headers: {
      "Content-Type": "application/json"
    },
    body: JSON.stringify(data)
  });

  if (!response.ok) {
    throw new Error(`HTTP error! Status: ${response.status}`);
  }

  return response.json();
}

// 3. Get one user + their posts at the same time
async function getUserSummary(userId) {
  const [user, posts] = await Promise.all([
    fetchJson(`${BASE_URL}/users/${userId}`),
    fetchJson(`${BASE_URL}/posts?userId=${userId}`)
  ]);

  return {
    name: user.name,
    city: user.address.city,
    postCount: posts.length
  };
}

// 4. Create a new post
async function addPost(userId, title, body) {
  const newPost = await postJson(`${BASE_URL}/posts`, {
    userId,
    title,
    body
  });

  console.log(`Created post with id ${newPost.id}`);
}

// 5. Main runner: executes all tasks in order
async function main() {
  try {
    // Task A: Create a post
    await addPost(1, "Learning Async JS", "Testing postJson and Promise.all");

    const userIds =[1,2,3];

    // Task B: Fetch users 1, 2, 3 at the SAME time (Fast)
    console.time("parallel");
    const parallelSummaries = await Promise.all(
      userIds.map((id) => getUserSummary(id))
    );
    for (const summary of parallelSummaries) {
      console.log(`${summary.name} - ${summary.city} - ${summary.postCount} posts`);
    }
    console.timeEnd("parallel");

    // Task C: Fetch users 1, 2, 3 ONE BY ONE (Slow)
    console.time("sequential");
    for (const id of userIds) {
      const summary = await getUserSummary(id);
      console.log(`${summary.name} - ${summary.city} - ${summary.postCount} posts`);
    }
    console.timeEnd("sequential");
  } catch (error) {
    console.log("Error:", error.message);
  }
}

main();

/*
GET
-> fetch(url) = request data
-> response.json() = convert JSON response into JS data
-> response.ok = check HTTP success

POST
-> method: "POST" = send/create data
-> headers = tell server the data format
-> JSON.stringify(data) = JS object to JSON text
-> body = data sent to server

HELPER FUNCTIONS
-> fetchJson(url) = reusable GET function
-> postJson(url, data) = reusable POST function

PROMISE.ALL()
-> Promise.all([p1, p2]) = wait for multiple Promises
-> Runs independent tasks concurrently
-> Results follow input order
-> One rejection rejects the entire Promise.all()

MAP()
-> userIds.map(id => getUserSummary(id))
-> Creates an array of Promises
-> Promise.all() waits for all results

SEQUENTIAL vs PARALLEL
-> Sequential = await tasks one by one
-> Parallel = start independent tasks together
-> Parallel is usually faster for independent API requests

FOR...OF
-> for (const item of array) = loop through items
-> await inside loop = wait before moving to next item

ERROR HANDLING
-> try = code that may fail
-> catch = handles errors from rejected Promises or thrown errors
-> fetch() does not automatically reject for HTTP 404 or 500
-> response.ok + throw = handle HTTP errors

COMMON MISTAKES
-> Do not forget await before Promise.all()
-> Do not forget JSON.stringify() in JSON POST requests
-> Do not use Promise.all() for dependent tasks
-> Do not assume response.ok checks network failures
-> One failed Promise makes Promise.all() reject

EDGE CASES
-> Promise.all([]) = resolves with []
-> Other tasks are not automatically cancelled after one rejection
-> JSONPlaceholder simulates POST; data is not permanently saved
*/