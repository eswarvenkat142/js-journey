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
