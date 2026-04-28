// ============================================================
// JavaScript Day 13 - Promise Solutions
// ============================================================

// ============================================================
// LEVEL 1: Creating Basic Promises
// ============================================================

// Exercise 1.1: Age Checker
function checkVotingEligibility(age) {
  return new Promise((resolve, reject) => {
    if (age >= 18) {
      resolve("You can vote!");
    } else {
      reject("You cannot vote yet");
    }
  });
}

checkVotingEligibility(20)
  .then((msg) => console.log(msg))
  .catch((err) => console.log(err));
// Output: You can vote!

checkVotingEligibility(16)
  .then((msg) => console.log(msg))
  .catch((err) => console.log(err));
// Output: You cannot vote yet

// -----------------------------------------------------------

// Exercise 1.2: Number Validator
function validateNumber(num) {
  return new Promise((resolve, reject) => {
    if (num > 0) {
      resolve(`Positive number: ${num}`);
    } else if (num < 0) {
      reject(`Negative number: ${num}`);
    } else {
      reject("Zero is not allowed");
    }
  });
}

validateNumber(42)
  .then((msg) => console.log(msg))
  .catch((err) => console.log(err));
// Output: Positive number: 42

validateNumber(-10)
  .then((msg) => console.log(msg))
  .catch((err) => console.log(err));
// Output: Negative number: -10

validateNumber(0)
  .then((msg) => console.log(msg))
  .catch((err) => console.log(err));
// Output: Zero is not allowed

// -----------------------------------------------------------

// Exercise 1.3: Password Strength Checker
function checkPassword(password) {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      if (password.length >= 8) {
        resolve("Strong password");
      } else {
        reject("Weak password - must be at least 8 characters");
      }
    }, 1000);
  });
}

checkPassword("abc123")
  .then((msg) => console.log("✅ ", msg))
  .catch((err) => console.log("❌ ", err));
// Output: ❌  Weak password - must be at least 8 characters

checkPassword("abc123xyz")
  .then((msg) => console.log("✅ ", msg))
  .catch((err) => console.log("❌ ", err));
// Output: ✅  Strong password

// -----------------------------------------------------------

// Exercise 1.4: Even or Odd
function checkEvenOdd(number) {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      if (number % 2 === 0) {
        resolve(`${number} is even`);
      } else {
        reject(`${number} is odd`);
      }
    }, 500);
  });
}

checkEvenOdd(10)
  .then((msg) => console.log(msg))
  .catch((err) => console.log(err));
// Output: 10 is even

checkEvenOdd(7)
  .then((msg) => console.log(msg))
  .catch((err) => console.log(err));
// Output: 7 is odd

// -----------------------------------------------------------

// Exercise 1.5: Grade Calculator
function calculateGrade(marks) {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      if (marks >= 90) resolve("Grade: A+");
      else if (marks >= 80) resolve("Grade: A");
      else if (marks >= 70) resolve("Grade: B");
      else if (marks >= 60) resolve("Grade: C");
      else if (marks >= 40) resolve("Grade: D");
      else reject("Failed");
    }, 1000);
  });
}

calculateGrade(95)
  .then((msg) => console.log(msg))
  .catch((err) => console.log(err));
// Output: Grade: A+

calculateGrade(75)
  .then((msg) => console.log(msg))
  .catch((err) => console.log(err));
// Output: Grade: B

calculateGrade(35)
  .then((msg) => console.log(msg))
  .catch((err) => console.log(err));
// Output: Failed

// ============================================================
// LEVEL 2: Consuming Promises
// ============================================================

// Exercise 2.1: Weather Checker
function getWeather(city) {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      const weather = {
        Mumbai: { temp: 32, condition: "Sunny" },
        Delhi: { temp: 28, condition: "Cloudy" },
        Bangalore: { temp: 24, condition: "Rainy" },
      };
      if (weather[city]) resolve(weather[city]);
      else reject("City not found");
    }, 1000);
  });
}

getWeather("Mumbai")
  .then((data) =>
    console.log(`Temperature: ${data.temp}°C, Condition: ${data.condition}`),
  )
  .catch((err) => console.log(err));
// Output: Temperature: 32°C, Condition: Sunny

// -----------------------------------------------------------

// Exercise 2.2: User Authentication
function login(username, password) {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      if (username === "admin" && password === "pass123") {
        resolve({ username, role: "admin", token: "abc123xyz" });
      } else {
        reject("Invalid credentials");
      }
    }, 1500);
  });
}

// Correct credentials
login("admin", "pass123")
  .then((user) => console.log(`Welcome, ${user.username}! Role: ${user.role}`))
  .catch((err) => console.log("Login failed:", err));
// Output: Welcome, admin! Role: admin

// Wrong credentials
login("admin", "wrongpass")
  .then((user) => console.log(`Welcome, ${user.username}!`))
  .catch((err) => console.log("Login failed:", err));
// Output: Login failed: Invalid credentials

// -----------------------------------------------------------

// Exercise 2.3: File Download Simulator
function downloadFile(filename) {
  return new Promise((resolve, reject) => {
    console.log("Downloading", filename, "...");
    setTimeout(() => {
      if (filename.endsWith(".pdf") || filename.endsWith(".jpg")) {
        resolve("Downloaded: " + filename + " (Size: 2.5 MB)");
      } else {
        reject("Error: Unsupported file format");
      }
    }, 2000);
  });
}

downloadFile("document.pdf")
  .then((msg) => console.log(msg))
  .catch((err) => console.log(err));
// Output: Downloaded: document.pdf (Size: 2.5 MB)

downloadFile("image.txt")
  .then((msg) => console.log(msg))
  .catch((err) => console.log(err));
// Output: Error: Unsupported file format

// -----------------------------------------------------------

// Exercise 2.4: Database Query
function queryDatabase(id) {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      const users = {
        101: { name: "Rahul", email: "rahul@example.com" },
        102: { name: "Priya", email: "priya@example.com" },
        103: { name: "Amit", email: "amit@example.com" },
      };
      if (users[id]) resolve(users[id]);
      else reject("User not found in database");
    }, 1000);
  });
}

queryDatabase(102)
  .then((user) => console.log(`Name: ${user.name}, Email: ${user.email}`))
  .catch((err) => console.log(err));
// Output: Name: Priya, Email: priya@example.com

queryDatabase(999)
  .then((user) => console.log(`Name: ${user.name}`))
  .catch((err) => console.log(err));
// Output: User not found in database

// -----------------------------------------------------------

// Exercise 2.5: API Response Handler
function fetchAPI(endpoint) {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      if (endpoint === "/users") {
        resolve({ data: ["User1", "User2", "User3"], status: 200 });
      } else if (endpoint === "/posts") {
        resolve({ data: ["Post1", "Post2"], status: 200 });
      } else {
        reject({ error: "Endpoint not found", status: 404 });
      }
    }, 1500);
  });
}

fetchAPI("/users")
  .then((res) => console.log(`Data: ${res.data}, Status: ${res.status}`))
  .catch((err) => console.log(`Error: ${err.error}, Status: ${err.status}`));
// Output: Data: User1,User2,User3, Status: 200

fetchAPI("/comments")
  .then((res) => console.log(`Data: ${res.data}, Status: ${res.status}`))
  .catch((err) => console.log(`Error: ${err.error}, Status: ${err.status}`));
// Output: Error: Endpoint not found, Status: 404

// ============================================================
// LEVEL 3: Promise Chaining
// ============================================================

// Exercise 3.1: Student Enrollment Process
function checkEligibility(marks) {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      console.log("Checking eligibility...");
      if (marks >= 60) resolve({ eligible: true, marks });
      else reject("Not eligible: Marks too low");
    }, 1000);
  });
}

function registerStudent(data) {
  return new Promise((resolve) => {
    setTimeout(() => {
      console.log("Registering student...");
      resolve({
        ...data,
        studentId: "STU" + Math.floor(Math.random() * 1000),
        enrolled: true,
      });
    }, 1000);
  });
}

function sendConfirmation(student) {
  return new Promise((resolve) => {
    setTimeout(() => {
      console.log("Sending confirmation email...");
      resolve("Enrollment complete! Student ID: " + student.studentId);
    }, 1000);
  });
}

checkEligibility(75)
  .then((data) => registerStudent(data))
  .then((student) => sendConfirmation(student))
  .then((msg) => console.log(msg))
  .catch((err) => console.log(err));
// Output:
// Checking eligibility...
// Registering student...
// Sending confirmation email...
// Enrollment complete! Student ID: STU<random>

// -----------------------------------------------------------

// Exercise 3.2: Food Delivery Chain
function placeOrder(item) {
  return new Promise((resolve) => {
    setTimeout(() => {
      console.log("Order placed:", item);
      resolve({ item, orderId: "ORD123" });
    }, 1000);
  });
}

function prepareFood(order) {
  return new Promise((resolve) => {
    setTimeout(() => {
      console.log("Preparing:", order.item);
      resolve({ ...order, status: "Prepared" });
    }, 2000);
  });
}

function deliverFood(order) {
  return new Promise((resolve) => {
    setTimeout(() => {
      console.log("Delivering:", order.item);
      resolve({ ...order, delivered: true });
    }, 1500);
  });
}

placeOrder("Pizza")
  .then((order) => prepareFood(order))
  .then((order) => deliverFood(order))
  .then(() => console.log("Order delivered successfully!"))
  .catch((err) => console.log(err));
// Output: Order placed: Pizza → Preparing: Pizza → Delivering: Pizza → Order delivered successfully!

// -----------------------------------------------------------

// Exercise 3.3: Bank Transaction
function verifyAccount(accountNumber) {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      if (accountNumber.length === 10)
        resolve({ accountNumber, verified: true });
      else reject("Invalid account number");
    }, 1000);
  });
}

function checkBalance(account) {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve({ ...account, balance: 5000 });
    }, 1000);
  });
}

function withdrawMoney(account, amount) {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      if (account.balance >= amount) {
        resolve({
          ...account,
          balance: account.balance - amount,
          withdrawn: amount,
        });
      } else {
        reject("Insufficient balance");
      }
    }, 1000);
  });
}

verifyAccount("1234567890")
  .then((account) => checkBalance(account))
  .then((account) => withdrawMoney(account, 2000))
  .then((account) =>
    console.log(
      `Withdrawn: ₹${account.withdrawn}. Remaining Balance: ₹${account.balance}`,
    ),
  )
  .catch((err) => console.log(err));
// Output: Withdrawn: ₹2000. Remaining Balance: ₹3000

// -----------------------------------------------------------

// Exercise 3.4: Multi-Step Form Submission
function validateForm(formData) {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      if (formData.name && formData.email)
        resolve({ ...formData, validated: true });
      else reject("Validation failed: Missing fields");
    }, 500);
  });
}

function saveToDatabase(data) {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve({ ...data, id: Date.now(), saved: true });
    }, 1000);
  });
}

function sendEmail(data) {
  return new Promise((resolve) => {
    setTimeout(() => {
      console.log("Email sent to:", data.email);
      resolve({ ...data, emailSent: true });
    }, 1000);
  });
}

function redirectUser(data) {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve("Redirecting to dashboard...");
    }, 500);
  });
}

const formData = { name: "Sneha", email: "sneha@example.com" };

validateForm(formData)
  .then((data) => saveToDatabase(data))
  .then((data) => sendEmail(data))
  .then((data) => redirectUser(data))
  .then((msg) => console.log(msg))
  .catch((err) => console.log(err));
// Output: Email sent to: sneha@example.com → Redirecting to dashboard...

// -----------------------------------------------------------

// Exercise 3.5: E-commerce Checkout
function addToCart(product) {
  return new Promise((resolve) => {
    setTimeout(() => {
      console.log("Added to cart:", product.name);
      resolve({ product, price: product.price });
    }, 500);
  });
}

function applyDiscount(cart) {
  return new Promise((resolve) => {
    setTimeout(() => {
      const discount = cart.price * 0.1;
      const finalPrice = cart.price - discount;
      resolve({ ...cart, discount, finalPrice });
    }, 1000);
  });
}

function processPayment(cart) {
  return new Promise((resolve) => {
    setTimeout(() => {
      console.log("Processing payment of ₹" + cart.finalPrice);
      resolve({ ...cart, paymentStatus: "Success" });
    }, 1500);
  });
}

function generateInvoice(cart) {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve({
        ...cart,
        invoiceId: "INV" + Date.now(),
        message: "Purchase complete!",
      });
    }, 500);
  });
}

const product = { name: "Laptop", price: 50000 };

addToCart(product)
  .then((cart) => applyDiscount(cart))
  .then((cart) => processPayment(cart))
  .then((cart) => generateInvoice(cart))
  .then((invoice) =>
    console.log(`${invoice.message} Final price paid: ₹${invoice.finalPrice}`),
  )
  .catch((err) => console.log(err));
// Output: Purchase complete! Final price paid: ₹45000

// ============================================================
// LEVEL 4: Advanced Promise Chaining
// ============================================================

// Exercise 4.1: Social Media Post
function loginSocial(username, password) {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      if (password.length >= 6) resolve({ username, token: "token123" });
      else reject("Password too short");
    }, 1000);
  });
}

function createPost(user, content) {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve({ ...user, post: content, postId: "POST" + Date.now() });
    }, 1000);
  });
}

function uploadImage(post, imageUrl) {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve({ ...post, image: imageUrl, imageUploaded: true });
    }, 1500);
  });
}

function notifyFollowers(post) {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve({ ...post, notificationsSent: 150 });
    }, 1000);
  });
}

loginSocial("john_dev", "secure123")
  .then((user) => createPost(user, "My first post!"))
  .then((post) => uploadImage(post, "image.jpg"))
  .then((post) => notifyFollowers(post))
  .then((post) => console.log(`Notifications sent: ${post.notificationsSent}`))
  .catch((err) => console.log(err));
// Output: Notifications sent: 150

// -----------------------------------------------------------

// Exercise 4.2: Travel Booking System
function searchFlights(destination) {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      const flights = ["Mumbai", "Delhi", "Bangalore", "Chennai"];
      if (flights.includes(destination)) {
        resolve({
          destination,
          flightNumber: "AI" + Math.floor(Math.random() * 1000),
          price: 5000,
        });
      } else {
        reject("No flights available to " + destination);
      }
    }, 1000);
  });
}

function selectSeat(flight, seatNumber) {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve({ ...flight, seat: seatNumber });
    }, 800);
  });
}

function makePayment(booking) {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      const success = Math.random() > 0.2; // 80% success
      if (success) resolve({ ...booking, paymentId: "PAY" + Date.now() });
      else reject("Payment failed. Please try again.");
    }, 1500);
  });
}

function sendTicket(booking) {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve({
        ...booking,
        ticketId: "TKT" + Date.now(),
        message: "Ticket sent to your email!",
      });
    }, 500);
  });
}

searchFlights("Mumbai")
  .then((flight) => selectSeat(flight, "12A"))
  .then((booking) => makePayment(booking))
  .then((booking) => sendTicket(booking))
  .then((ticket) =>
    console.log(`${ticket.message} Ticket ID: ${ticket.ticketId}`),
  )
  .catch((err) => console.log("Booking failed:", err));
// Output: Ticket sent to your email! Ticket ID: TKT<timestamp>
//      or: Booking failed: Payment failed. Please try again.

// -----------------------------------------------------------

// Exercise 4.3: Recipe Cooking Simulator
function gatherIngredients(recipe) {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      const available = ["Pasta", "Pizza", "Curry"];
      if (available.includes(recipe))
        resolve({ recipe, ingredients: "gathered" });
      else reject("Ingredients not available for " + recipe);
    }, 1000);
  });
}

function prepIngredients(dish) {
  return new Promise((resolve) => {
    setTimeout(() => {
      console.log("Chopping, washing, measuring...");
      resolve({ ...dish, prepped: true });
    }, 1500);
  });
}

function cook(dish, duration) {
  return new Promise((resolve) => {
    setTimeout(() => {
      console.log("Cooking", dish.recipe, "...");
      resolve({ ...dish, cooked: true });
    }, duration);
  });
}

function serve(dish) {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve({ ...dish, served: true, message: "Enjoy your meal!" });
    }, 500);
  });
}

gatherIngredients("Pasta")
  .then((dish) => prepIngredients(dish))
  .then((dish) => cook(dish, 2000))
  .then((dish) => serve(dish))
  .then((dish) => console.log(dish.message))
  .catch((err) => console.log(err));
// Output: Chopping... → Cooking Pasta... → Enjoy your meal!

// -----------------------------------------------------------

// Exercise 4.4: Data Processing Pipeline
function fetchData(source) {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve({ source, rawData: [12, 45, 67, 89, 34, 23, 56, 78, 90, 11] });
    }, 1000);
  });
}

function cleanData(dataset) {
  return new Promise((resolve) => {
    setTimeout(() => {
      const cleaned = dataset.rawData.filter((num) => num >= 20);
      resolve({ ...dataset, cleanedData: cleaned });
    }, 1000);
  });
}

function analyzeData(dataset) {
  return new Promise((resolve) => {
    setTimeout(() => {
      const sum = dataset.cleanedData.reduce((a, b) => a + b, 0);
      const avg = sum / dataset.cleanedData.length;
      resolve({ ...dataset, average: avg, total: sum });
    }, 1000);
  });
}

function generateReport(dataset) {
  return new Promise((resolve) => {
    setTimeout(() => {
      const report = `
Report for ${dataset.source}:
Total records: ${dataset.cleanedData.length}
Sum: ${dataset.total}
Average: ${dataset.average.toFixed(2)}
      `;
      resolve(report);
    }, 500);
  });
}

fetchData("Sales Database")
  .then((data) => cleanData(data))
  .then((data) => analyzeData(data))
  .then((data) => generateReport(data))
  .then((report) => console.log(report))
  .catch((err) => console.log(err));
// Output: Report for Sales Database: Total records: 8, Sum: 482, Average: 60.25

// -----------------------------------------------------------

// Exercise 4.5: Game Level Progression
function completeLevel(levelNumber, playerScore) {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      const requiredScore = levelNumber * 100;
      if (playerScore >= requiredScore) {
        console.log(`✅ Level ${levelNumber} completed!`);
        resolve({
          level: levelNumber,
          score: playerScore,
          nextLevel: levelNumber + 1,
        });
      } else {
        reject(`❌ Failed Level ${levelNumber}. Score too low.`);
      }
    }, 1000);
  });
}

function unlockReward(gameData) {
  return new Promise((resolve) => {
    setTimeout(() => {
      const rewards = ["Gold Sword", "Magic Shield", "Speed Boots"];
      resolve({
        ...gameData,
        reward: rewards[gameData.level - 1],
        message:
          "Congratulations! You unlocked: " + rewards[gameData.level - 1],
      });
    }, 1000);
  });
}

completeLevel(1, 150)
  .then((data) => completeLevel(2, 250))
  .then((data) => completeLevel(3, 350))
  .then((data) => unlockReward(data))
  .then((data) => console.log(data.message))
  .catch((err) => console.log(err));
// Output: ✅ Level 1 → ✅ Level 2 → ✅ Level 3 → Congratulations! You unlocked: Speed Boots

// ============================================================
// CHALLENGE EXERCISES
// ============================================================

// Challenge 1: Error Recovery Chain
function step1() {
  return new Promise((resolve) => {
    setTimeout(() => {
      console.log("Step 1: Success");
      resolve("Data from step 1");
    }, 1000);
  });
}

function step2() {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      reject("Step 2: Failed!");
    }, 1000);
  });
}

function step3() {
  return new Promise((resolve) => {
    setTimeout(() => {
      console.log("Step 3: Success");
      resolve("Data from step 3");
    }, 1000);
  });
}

// Key trick: add .catch() BETWEEN step2 and step3 to recover from step2's failure
step1()
  .then(() => step2())
  .catch((err) => {
    console.log("Caught error:", err, "→ Continuing to step 3...");
    return "Recovered from step 2"; // returning a value lets the chain continue
  })
  .then(() => step3())
  .then((result) => console.log("Final result:", result))
  .catch((err) => console.log("Unrecoverable error:", err));
// Output: Step 1: Success → Caught error: Step 2: Failed! → Continuing...
//         → Step 3: Success → Final result: Data from step 3

// -----------------------------------------------------------

// Challenge 2: Parallel Promise Array (Promise.all)
function fetchUser(userId) {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve({ id: userId, name: `User${userId}` });
    }, Math.random() * 2000);
  });
}

Promise.all([
  fetchUser(1),
  fetchUser(2),
  fetchUser(3),
  fetchUser(4),
  fetchUser(5),
])
  .then((users) => {
    users.forEach((user) => console.log(user.name));
  })
  .catch((err) => console.log(err));
// Output (in order): User1, User2, User3, User4, User5
// (all resolve together even though each has a random delay)

// -----------------------------------------------------------

// Challenge 3: Promise Race
function slowAPI() {
  return new Promise((resolve) => {
    setTimeout(() => resolve("Slow API responded"), 3000);
  });
}

function fastAPI() {
  return new Promise((resolve) => {
    setTimeout(() => resolve("Fast API responded"), 1000);
  });
}

function mediumAPI() {
  return new Promise((resolve) => {
    setTimeout(() => resolve("Medium API responded"), 2000);
  });
}

Promise.race([slowAPI(), fastAPI(), mediumAPI()])
  .then((result) => console.log("Winner:", result))
  .catch((err) => console.log(err));
// Output: Winner: Fast API responded
// (fastAPI wins because it resolves first at 1000ms)
