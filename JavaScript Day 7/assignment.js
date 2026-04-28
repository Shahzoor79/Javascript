// =====================
// SECTION 1: FUNCTIONS BASICS
// =====================

// Q1: Pattern
function printPattern() {
  let stars = "";
  for (let i = 1; i <= 4; i++) {
    stars += "**";
    console.log(stars);
  }
}
printPattern();

// Q2: Student Info
function studentInfo() {
  console.log("Name: John Doe");
  console.log("Age: 20");
  console.log("Course: JavaScript");
}
studentInfo();

// =====================
// SECTION 2: FUNCTIONS WITH ARGUMENTS
// =====================

// Q1: Multiply Three Numbers
function multiplyThree(a, b, c) {
  console.log(a * b * c);
}
multiplyThree(2, 3, 4);
multiplyThree(5, 5, 2);

// Q2: Voting Eligibility
function isEligibleToVote(name, age) {
  if (age >= 18) {
    console.log(`${name} is eligible to vote`);
  } else {
    console.log(`${name} is not eligible to vote`);
  }
}
isEligibleToVote("Alice", 20);
isEligibleToVote("Bob", 16);

// =====================
// SECTION 3: RETURN KEYWORD
// =====================

// Q1: Find Largest
function findLargest(a, b) {
  return a > b ? a : b;
}
let max = findLargest(10, 25);
console.log(max);

// Q2: Discount Calculator
function calculateDiscount(price, discount) {
  return price - (price * discount / 100);
}
let finalPrice = calculateDiscount(100, 20);
console.log(finalPrice);

let salePrice = calculateDiscount(500, 10);
console.log(salePrice);

// =====================
// SECTION 4: SCOPE
// =====================

// Q1: Output Explanation
let x = 10;
function test() {
  let x = 20;
  console.log(x); // 20 (local scope)
}
test();
console.log(x); // 10 (global scope)

// Q2: Fix Error
function calculate() {
  let result = 100;
  console.log(result); // must print inside function
}
calculate();

// =====================
// SECTION 5: LEXICAL SCOPE
// =====================

// Q1
function outer() {
  let message = "Hello";

  function inner() {
    console.log(message);
  }

  inner();
}
outer();

// Q2 Explanation
function parent() {
  let a = 10;

  function child() {
    let b = 20;
    console.log(a + b); // 30
  }

  child();
  // console.log(b); ❌ Error (not accessible)
}
parent();

// =====================
// SECTION 6: FUNCTION EXPRESSIONS
// =====================

// Q1
const divide = function(a, b) {
  return a / b;
};
console.log(divide(10, 2));

// Q2: Celsius to Fahrenheit
const celsiusToFahrenheit = function(c) {
  return (c * 9/5) + 32;
};
console.log(celsiusToFahrenheit(25));

// =====================
// SECTION 7: HIGHER-ORDER FUNCTIONS
// =====================

// Q1
function executeOperation(a, b, operation) {
  return operation(a, b);
}

const add = (a, b) => a + b;
const multiply = (a, b) => a * b;

console.log(executeOperation(5, 3, add));
console.log(executeOperation(5, 3, multiply));

// Q2
function repeat(fn, n) {
  for (let i = 0; i < n; i++) {
    fn();
  }
}

const sayHello = () => console.log("Hello!");
repeat(sayHello, 4);

// =====================
// SECTION 8: METHODS
// =====================

// Q1: Student Object
const student = {
  name: "Alice",
  marks: [85, 90, 78, 92],
  getAverage() {
    let sum = 0;
    for (let mark of this.marks) {
      sum += mark;
    }
    return sum / this.marks.length;
  }
};
console.log(student.getAverage());

// Q2: Rectangle Object
const rectangle = {
  length: 10,
  width: 5,

  getArea() {
    return this.length * this.width;
  },

  getPerimeter() {
    return 2 * (this.length + this.width);
  }
};

console.log(rectangle.getArea());
console.log(rectangle.getPerimeter());             