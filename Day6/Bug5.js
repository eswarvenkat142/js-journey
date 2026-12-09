const BASE_URL = "https://jsonplaceholder.typicode.com";

async function getTitles(ids) {
  const titles = ids.map(async (id) => {
    const response = await fetch(`${BASE_URL}/todos/${id}`);
    const data = await response.json();
    return  data.title;
  });
  return Promise.all(titles);   // added promise.all()
}

async function main() {
  const result = await getTitles([1, 2, 3]);
  console.log(result);
}

main();

//Part-B

async function savePost(title) {
  const response = await fetch(`${BASE_URL}/posts`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json" //added headers
    },
    body: JSON.stringify({ title, userId: 1 })
  });
  const data = await response.json();
  console.log(data.title);
}

savePost("Hello");