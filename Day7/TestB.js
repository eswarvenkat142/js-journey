// task 1

const items = [
  { name: "pen", price: 10, qty: 5, category: "stationery" },
  { name: "book", price: 50, qty: 0, category: "stationery" },
  { name: "apple", price: 20, qty: 12, category: "food" },
  { name: "bread", price: 30, qty: 3, category: "food" },
  { name: "bag", price: 400, qty: 2, category: "accessories" }
];

function totalValue(items) {
  const total = (items) => items.reduce((sum, i) => sum + i.price * i.qty, 0);
  return total;
}

function inStock(items) {
  return items
    .filter(item => item.qty > 0)
    .map(item => item.name);
}

function mostExpensive(items) {
  if (items.length === 0) {
    return null;
  }
  
  let maxItem = items[0];
  for (let i = 1; i < items.length; i++) {
    if (items[i].price > maxItem.price) {
      maxItem = items[i];
    }
  }
  return maxItem;
}

function countByCategory(items) {
  const result = {};
  for (let item of items) {
    if (result[item.category]) {
      result[item.category]++;
    } else {
      result[item.category] = 1;
    }
  }
  return result;
}

console.log("total:", totalValue(items));
console.log("inStock:", inStock(items));
console.log("expensive item:", mostExpensive(items));
console.log("count by category:", countByCategory(items));

console.log("empty total:", totalValue([]));
console.log("empty inStock:", inStock([]));
console.log("empty expensive:", mostExpensive([]));
console.log("empty category:", countByCategory([]));


// task 2

function makeCounter(start = 0, step = 1) {
  let count = start;

  return {
    next() {
      count = count + step;
      return count;
    },
    current() {
      return count;
    },
    reset() {
      count = start;
      return count;
    }
  };
}

const counterA = makeCounter(10, 5);
const counterB = makeCounter();

console.log("A next:", counterA.next());
console.log("A next:", counterA.next());
console.log("B next:", counterB.next());
console.log("A current:", counterA.current());
console.log("B current:", counterB.current());

console.log("A reset:", counterA.reset());
console.log("A current:", counterA.current());
console.log("B current:", counterB.current());


// task 3

const users = [
  { id: 1, name: "Ravi" },
  { id: 2, name: "Sita" },
  { id: 3, name: "Arun" }
];

const posts = [
  { userId: 1, title: "First" },
  { userId: 1, title: "Second" },
  { userId: 2, title: "Hello" }
];

function fakeGetUser(id) {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      const user = users.find(u => u.id === id);
      if (user) {
        resolve(user);
      } else {
        reject(new Error("User not found"));
      }
    }, 300);
  });
}

function fakeGetPosts(userId) {
  return new Promise((resolve) => {
    setTimeout(() => {
      const userPosts = posts.filter(p => p.userId === userId);
      resolve(userPosts);
    }, 300);
  });
}

async function getUserWithPosts(id) {
  const [user, userPosts] = await Promise.all([
    fakeGetUser(id),
    fakeGetPosts(id)
  ]);

  return {
    name: user.name,
    postCount: userPosts.length
  };
}

async function getMany(ids) {
  const promises = ids.map(id => getUserWithPosts(id));
  return await Promise.all(promises);
}

async function start() {
  // single user tests
  try {
    console.log(await getUserWithPosts(1));
    console.log(await getUserWithPosts(3));
    console.log(await getUserWithPosts(99));
  } catch (err) {
    console.log("Error:", err.message);
  }

  // multiple users test
  console.time("getManyValid");
  try {
    const validResults = await getMany([1, 2, 3]);
    console.log("Results:", validResults);
  } catch (err) {
    console.log("Failed:", err.message);
  }
  console.timeEnd("getManyValid");

  // mixed valid and invalid ids
  try {
    const mixedResults = await getMany([1, 99]);
    console.log("Results:", mixedResults);
  } catch (err) {
    console.log("Error fetching users:", err.message);
  }
}

start();

/*- Empty Array Edge Cases -> guard functions early (if (items.length === 0) return null) -> prevents crashes or undefined returns
  - .filter() + .map() -> .filter() selects matching objects; .map() extracts or reshapes values
  - Object Comparison -> comparing two objects (a > b) fails -> always compare specific properties (a.price > b.price)
  - Closures -> inner methods remember outer variables after the parent function finishes -> each call creates isolated state
  - Promise.all() -> runs independent async tasks in parallel (faster) -> rejects immediately if ANY single promise fails
  - try / catch with await -> always wrap awaited calls that can reject -> catches errors cleanly via err.message
  */