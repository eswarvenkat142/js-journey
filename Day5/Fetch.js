async function getUserDetails() {
  try {
    const response = await fetch("https://jsonplaceholder.typicode.com/users/1");

    if (!response.ok) {
      throw new Error(`Request failed with status ${response.status}`);
    }

    const user = await response.json();
    console.log(user.name, user.email, user.address.city);
  } catch (error) {
    console.log("Failed:", error.message);
  }
}

getUserDetails();


async function getTodosSummary() {
  try {
    const response = await fetch("https://jsonplaceholder.typicode.com/todos");

    if (!response.ok) {
      throw new Error(`Request failed with status ${response.status}`);
    }

    const todos = await response.json();

    // 1. Count how many are completed
    const completedTodos = todos.filter((todo) => todo.completed);
    console.log("Completed count:", completedTodos.length);

    // 2. Get the titles of the first 5 todos
    const firstFiveTitles = todos.slice(0, 5).map((todo) => todo.title);
    console.log("First 5 titles:", firstFiveTitles);
  } catch (error) {
    console.log("Failed:", error.message);
  }
}

getTodosSummary();
