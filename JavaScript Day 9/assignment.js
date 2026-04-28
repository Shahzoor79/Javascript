// ===============================================================================
// JAVASCRIPT DAY 9: MODERN ARRAY METHODS & ES6 FEATURES - ASSIGNMENT & SOLUTIONS
// ===============================================================================

// ============================================================================
// PART 1: forEach METHOD
// ============================================================================

console.log("\n=== PART 1: forEach METHOD ===\n");

// Question 1: Print all product names with "Available:" prefix
console.log("Question 1: Product Availability List");
const products = ["Laptop", "Mouse", "Keyboard", "Monitor", "Headphones"];

products.forEach((product) => {
  console.log(`Available: ${product}`);
});

// Question 2: Calculate and display total using forEach
console.log("\nQuestion 2: Calculate Total with forEach");
const prices = [499, 299, 399, 599, 199];
let totalPrice = 0;

prices.forEach((price) => {
  totalPrice += price;
});
console.log(`Total Cost: $${totalPrice}`);

// Question 3: forEach with index - print item numbers
console.log("\nQuestion 3: Item List with Index");
const fruits = ["Apple", "Banana", "Orange", "Mango", "Grapes"];

fruits.forEach((fruit, index) => {
  console.log(`${index + 1}. ${fruit}`);
});

// ============================================================================
// PART 2: map METHOD
// ============================================================================

console.log("\n=== PART 2: map METHOD ===\n");

// Question 1: Double all numbers using map
console.log("Question 1: Double All Numbers");
const numbers = [1, 2, 3, 4, 5];
const doubled = numbers.map((num) => num * 2);
console.log("Original:", numbers);
console.log("Doubled:", doubled);

// Question 2: Convert prices to EUR (multiply by 0.85)
console.log("\nQuestion 2: Convert Prices to EUR");
const usdPrices = [100, 200, 150, 300];
const eurPrices = usdPrices.map((price) => (price * 0.85).toFixed(2));
console.log("USD Prices:", usdPrices);
console.log("EUR Prices:", eurPrices);

// Question 3: Extract names from student objects
console.log("\nQuestion 3: Extract Student Names");
const students = [
  { name: "John", age: 20, marks: 85 },
  { name: "Sarah", age: 21, marks: 92 },
  { name: "Mike", age: 19, marks: 78 },
];
const studentNames = students.map((student) => student.name);
console.log("Student Names:", studentNames);

// Question 4: Create greeting messages for each person
console.log("\nQuestion 4: Create Greeting Messages");
const people = ["Alice", "Bob", "Charlie"];
const greetings = people.map((person) => `Hello, ${person}! Welcome!`);
greetings.forEach((greeting) => console.log(greeting));

// ============================================================================
// PART 3: filter METHOD
// ============================================================================

console.log("\n=== PART 3: filter METHOD ===\n");

// Question 1: Filter even numbers
console.log("Question 1: Filter Even Numbers");
const allNumbers = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];
const evenNumbers = allNumbers.filter((num) => num % 2 === 0);
console.log("All Numbers:", allNumbers);
console.log("Even Numbers:", evenNumbers);

// Question 2: Filter passing students (marks >= 75)
console.log("\nQuestion 2: Filter Passing Students");
const allStudents = [
  { name: "John", marks: 85 },
  { name: "Sarah", marks: 92 },
  { name: "Mike", marks: 68 },
  { name: "Emma", marks: 88 },
  { name: "Tom", marks: 71 },
];
const passingStudents = allStudents.filter((student) => student.marks >= 75);
console.log("Passing Students:", passingStudents);

// Question 3: Filter words longer than 5 characters
console.log("\nQuestion 3: Long Words Filter");
const words = ["cat", "elephant", "dog", "butterfly", "ant", "giraffe"];
const longWords = words.filter((word) => word.length > 5);
console.log("All Words:", words);
console.log("Long Words (>5 chars):", longWords);

// Question 4: Filter products under budget
console.log("\nQuestion 4: Products Under Budget");
const productList = [
  { name: "Laptop", price: 1000 },
  { name: "Mouse", price: 20 },
  { name: "Keyboard", price: 80 },
  { name: "Monitor", price: 300 },
  { name: "USB Cable", price: 10 },
];
const budget = 100;
const affordableProducts = productList.filter((p) => p.price <= budget);
console.log(`Products under $${budget}:`, affordableProducts);

// ============================================================================
// PART 4: some AND every METHODS
// ============================================================================

console.log("\n=== PART 4: some AND every METHODS ===\n");

// Question 1: Check if all students are adults (age >= 18)
console.log("Question 1: Check if All Students Are Adults");
const ageGroup1 = [20, 25, 22, 30];
const ageGroup2 = [20, 17, 22, 30];
console.log("Group 1 - All adults?", ageGroup1.every((age) => age >= 18)); // true
console.log("Group 2 - All adults?", ageGroup2.every((age) => age >= 18)); // false

// Question 2: Check if any price exceeds budget
console.log("\nQuestion 2: Check if Any Price Exceeds Budget");
const priceList1 = [50, 75, 120, 30];
const priceList2 = [50, 75, 99, 30];
const maxBudget = 100;
console.log(
  "List 1 - Any price > $" + maxBudget + "?",
  priceList1.some((price) => price > maxBudget)
); // true
console.log(
  "List 2 - Any price > $" + maxBudget + "?",
  priceList2.some((price) => price > maxBudget)
); // false

// Question 3: Validate form fields (all must be filled)
console.log("\nQuestion 3: Form Validation");
const formData1 = ["John", "john@email.com", "password123"];
const formData2 = ["John", "", "password123"];
console.log("Form 1 - All fields filled?", formData1.every((field) => field.length > 0)); // true
console.log("Form 2 - All fields filled?", formData2.every((field) => field.length > 0)); // false

// Question 4: Check if any number is negative
console.log("\nQuestion 4: Check for Negative Numbers");
const numList1 = [5, 10, 15, 20];
const numList2 = [5, -3, 15, 20];
console.log("List 1 - Any negative?", numList1.some((num) => num < 0)); // false
console.log("List 2 - Any negative?", numList2.some((num) => num < 0)); // true

// ============================================================================
// PART 5: reduce METHOD
// ============================================================================

console.log("\n=== PART 5: reduce METHOD ===\n");

// Question 1: Sum all numbers
console.log("Question 1: Sum of Numbers");
const numsToSum = [10, 20, 30, 40, 50];
const sum = numsToSum.reduce((total, num) => total + num, 0);
console.log("Numbers:", numsToSum);
console.log("Sum:", sum);

// Question 2: Find maximum value
console.log("\nQuestion 2: Find Maximum Value");
const maxNumbers = [45, 78, 12, 89, 34];
const maximum = maxNumbers.reduce((max, num) => (num > max ? num : max), maxNumbers[0]);
console.log("Numbers:", maxNumbers);
console.log("Maximum:", maximum);

// Question 3: Count occurrences of items
console.log("\nQuestion 3: Count Occurrences");
const itemList = ["apple", "banana", "apple", "mango", "apple", "banana"];
const itemCount = itemList.reduce((counter, item) => {
  counter[item] = (counter[item] || 0) + 1;
  return counter;
}, {});
console.log("Items:", itemList);
console.log("Count:", itemCount);

// Question 4: Calculate total cart cost
console.log("\nQuestion 4: Total Cart Cost");
const cartItems = [
  { name: "Shirt", price: 500, quantity: 2 },
  { name: "Shoes", price: 1200, quantity: 1 },
  { name: "Hat", price: 300, quantity: 3 },
];
const totalCost = cartItems.reduce(
  (sum, item) => sum + item.price * item.quantity,
  0
);
console.log("Cart Items:", cartItems);
console.log("Total Cost: $" + totalCost);

// Question 5: Flatten nested arrays
console.log("\nQuestion 5: Flatten Nested Arrays");
const nested = [[1, 2], [3, 4], [5, 6]];
const flattened = nested.reduce((acc, arr) => acc.concat(arr), []);
console.log("Nested:", nested);
console.log("Flattened:", flattened);

// ============================================================================
// PART 6: DEFAULT PARAMETERS
// ============================================================================

console.log("\n=== PART 6: DEFAULT PARAMETERS ===\n");

// Question 1: Greet function with default name
console.log("Question 1: Default Greeting");
function greet(name = "Guest") {
  console.log(`Hello, ${name}!`);
}
greet("Alice"); // Hello, Alice!
greet(); // Hello, Guest!

// Question 2: Calculate shipping cost with default fee
console.log("\nQuestion 2: Shipping Cost Calculator");
function calculateShipping(amount, shippingFee = 50) {
  return amount + shippingFee;
}
console.log("$100 with default fee:", calculateShipping(100)); // 150
console.log("$100 with custom fee:", calculateShipping(100, 30)); // 130

// Question 3: Create user profile with defaults
console.log("\nQuestion 3: User Profile Creation");
function createProfile(name, age = 18, country = "USA") {
  return { name, age, country };
}
console.log(createProfile("John")); // { name: "John", age: 18, country: "USA" }
console.log(createProfile("Priya", 25, "India")); // { name: "Priya", age: 25, country: "India" }

// Question 4: Discount calculator with default rate
console.log("\nQuestion 4: Discount Calculator");
function applyDiscount(price, discountRate = 0.1) {
  return price - price * discountRate;
}
console.log("$100 with 10% discount:", applyDiscount(100)); // 90
console.log("$100 with 20% discount:", applyDiscount(100, 0.2)); // 80

// ============================================================================
// PART 7: SPREAD OPERATOR (...)
// ============================================================================

console.log("\n=== PART 7: SPREAD OPERATOR ===\n");

// Question 1: Copy an array
console.log("Question 1: Copy Array");
const original = [1, 2, 3];
const copy = [...original];
copy.push(4);
console.log("Original:", original); // [1, 2, 3]
console.log("Copy:", copy); // [1, 2, 3, 4]

// Question 2: Merge arrays
console.log("\nQuestion 2: Merge Arrays");
const fruitList = ["apple", "banana"];
const vegetableList = ["carrot", "potato"];
const allFood = [...fruitList, ...vegetableList];
console.log("Fruits:", fruitList);
console.log("Vegetables:", vegetableList);
console.log("All Food:", allFood);

// Question 3: Add elements while copying
console.log("\nQuestion 3: Add Elements While Copying");
const nums = [2, 3, 4];
const moreNums = [1, ...nums, 5, 6];
console.log("Original:", nums);
console.log("With additions:", moreNums);

// Question 4: Copy and update object
console.log("\nQuestion 4: Copy and Update Object");
const user = {
  name: "Tony Stark",
  email: "tony@stark.com",
};
const updatedUser = {
  ...user,
  city: "New York",
  email: "ironman@stark.com", // overwrite
};
console.log("Original:", user);
console.log("Updated:", updatedUser);

// Question 5: Pass array as arguments
console.log("\nQuestion 5: Pass Array as Arguments");
const arrNumbers = [10, 20, 30, 40, 50];
const max = Math.max(...arrNumbers);
const min = Math.min(...arrNumbers);
console.log("Numbers:", arrNumbers);
console.log("Max:", max);
console.log("Min:", min);

// ============================================================================
// PART 8: REST OPERATOR (...)
// ============================================================================

console.log("\n=== PART 8: REST OPERATOR ===\n");

// Question 1: Sum any number of arguments
console.log("Question 1: Sum Multiple Arguments");
function sumAll(...numbers) {
  return numbers.reduce((total, num) => total + num, 0);
}
console.log("Sum(1, 2, 3):", sumAll(1, 2, 3)); // 6
console.log("Sum(5, 10, 15, 20):", sumAll(5, 10, 15, 20)); // 50
console.log("Sum(100):", sumAll(100)); // 100

// Question 2: First and rest parameters
console.log("\nQuestion 2: First and Rest");
function announce(first, ...others) {
  console.log(`Winner: ${first}`);
  console.log(`Runners-up: ${others.join(", ")}`);
}
announce("Alice", "Bob", "Charlie", "David");

// Question 3: Combine with regular parameters
console.log("\nQuestion 3: Captain, Vice-Captain, and Players");
function createTeam(captain, viceCaptain, ...players) {
  return {
    captain,
    viceCaptain,
    players,
  };
}
const team = createTeam("Virat", "Rohit", "Dhoni", "Hardik", "Bumrah");
console.log("Team:", team);

// Question 4: Find maximum from rest parameters
console.log("\nQuestion 4: Find Maximum from Arguments");
function findMax(...nums) {
  return Math.max(...nums);
}
console.log("Max of (45, 78, 23, 89, 34):", findMax(45, 78, 23, 89, 34)); // 89

// Question 5: Multiply all numbers by a factor
console.log("\nQuestion 5: Multiply All Numbers");
function multiplyAll(multiplier, ...numbers) {
  return numbers.map((num) => num * multiplier);
}
console.log("Multiply by 2:", multiplyAll(2, 1, 2, 3, 4)); // [2, 4, 6, 8]
console.log("Multiply by 10:", multiplyAll(10, 5, 6, 7)); // [50, 60, 70]

// ============================================================================
// PART 9: ARRAY DESTRUCTURING
// ============================================================================

console.log("\n=== PART 9: ARRAY DESTRUCTURING ===\n");

// Question 1: Basic destructuring
console.log("Question 1: Basic Destructuring");
const colors = ["Red", "Green", "Blue"];
const [color1, color2, color3] = colors;
console.log("Colors:", colors);
console.log("Color 1:", color1); // Red
console.log("Color 2:", color2); // Green

// Question 2: Skip elements
console.log("\nQuestion 2: Skip Elements");
const allNumbers2 = [1, 2, 3, 4, 5];
const [first, , third, , fifth] = allNumbers2;
console.log("Array:", allNumbers2);
console.log("First:", first); // 1
console.log("Third:", third); // 3
console.log("Fifth:", fifth); // 5

// Question 3: Swap variables using destructuring
console.log("\nQuestion 3: Swap Variables");
let a = 10;
let b = 20;
console.log("Before swap - a:", a, "b:", b);
[a, b] = [b, a];
console.log("After swap - a:", a, "b:", b);

// Question 4: Default values in destructuring
console.log("\nQuestion 4: Destructuring with Defaults");
const [x = 5, y = 10] = [1];
console.log("x:", x); // 1 (from array)
console.log("y:", y); // 10 (default)

// Question 5: Get first and rest
console.log("\nQuestion 5: First and Rest Elements");
const scores = [95, 87, 92, 78, 85];
const [highest, ...remaining] = scores;
console.log("Highest:", highest); // 95
console.log("Remaining:", remaining); // [87, 92, 78, 85]

// ============================================================================
// PART 10: OBJECT DESTRUCTURING
// ============================================================================

console.log("\n=== PART 10: OBJECT DESTRUCTURING ===\n");

// Question 1: Basic object destructuring
console.log("Question 1: Basic Object Destructuring");
const person = {
  name: "John",
  age: 30,
  city: "NYC",
};
const { name, age, city } = person;
console.log("Name:", name); // John
console.log("Age:", age); // 30

// Question 2: Renaming variables
console.log("\nQuestion 2: Rename During Destructuring");
const product = {
  productName: "Laptop",
  productPrice: 999,
};
const { productName: pName, productPrice: pPrice } = product;
console.log("Product Name:", pName); // Laptop
console.log("Product Price:", pPrice); // 999

// Question 3: Default values in object destructuring
console.log("\nQuestion 3: Object Destructuring with Defaults");
const settings = {
  theme: "dark",
};
const { theme, language = "English" } = settings;
console.log("Theme:", theme); // dark
console.log("Language:", language); // English (default)

// Question 4: Nested object destructuring
console.log("\nQuestion 4: Nested Object Destructuring");
const employee = {
  name: "Sarah",
  address: {
    city: "Mumbai",
    zip: 400001,
  },
};
const {
  name: empName,
  address: { city: empCity, zip: empZip },
} = employee;
console.log("Name:", empName); // Sarah
console.log("City:", empCity); // Mumbai
console.log("Zip:", empZip); // 400001

// Question 5: Function parameters with object destructuring
console.log("\nQuestion 5: Destructuring in Function Parameters");
function displayUser({ name, age, country = "India" }) {
  console.log(`${name} is ${age} years old from ${country}`);
}
displayUser({ name: "Priya", age: 22 }); // Uses default country
displayUser({ name: "Tom", age: 25, country: "USA" });

// ============================================================================
// PART 11: COMBINED EXERCISES
// ============================================================================

console.log("\n=== PART 11: COMBINED EXERCISES ===\n");

// Question 1: Filter, Map, and Reduce
console.log("Question 1: Filter High Scores, Map to Grades, Total");
const scores2 = [45, 78, 89, 34, 92, 56, 88];
const highScores = scores2
  .filter((score) => score >= 60)
  .map((score) => (score >= 90 ? "A" : score >= 80 ? "B" : "C"))
  .reduce((count, grade) => {
    count[grade] = (count[grade] || 0) + 1;
    return count;
  }, {});
console.log("Original Scores:", scores2);
console.log("High Scores Graded:", highScores);

// Question 2: Spread and Rest with Default Parameters
console.log("\nQuestion 2: Calculate Average with Defaults");
function calculateAverage(name, ...marks) {
  const average = marks.reduce((sum, mark) => sum + mark, 0) / marks.length;
  return { name, average: average.toFixed(2), totalMarks: marks.length };
}
console.log(calculateAverage("John", 85, 90, 78));
console.log(calculateAverage("Sarah", 92, 88, 95, 89));

// Question 3: Complex Destructuring and Filtering
console.log("\nQuestion 3: Extract and Filter Users");
const users = [
  { id: 1, name: "Alice", age: 28, active: true },
  { id: 2, name: "Bob", age: 22, active: false },
  { id: 3, name: "Charlie", age: 35, active: true },
  { id: 4, name: "Diana", age: 25, active: true },
];

const activeUsers = users.filter(({ active }) => active);
activeUsers.forEach(({ id, name, age }) => {
  console.log(`User ${id}: ${name} (Age: ${age})`);
});
