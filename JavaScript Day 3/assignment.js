// ============================================================
// JavaScript Day 3 Assignment - Complete Solutions
// ============================================================

// ============================================================
// PART A: if-else Statements
// ============================================================

// Problem 1: Number Sign
let num = -5;
if (num > 0) {
  console.log("Positive number");
} else if (num < 0) {
  console.log("Negative number"); // Output: "Negative number"
} else {
  console.log("Zero");
}

// -------------------------------------------------------

// Problem 2: Eligible for License
let age = 17;
if (age >= 18) {
  console.log("Eligible for license");
} else {
  console.log("Not eligible for license"); // Output: "Not eligible for license"
}

// -------------------------------------------------------

// Problem 3: Grade Calculator
let marks = 85;
if (marks >= 90) {
  console.log("Grade: A");
} else if (marks >= 80) {
  console.log("Grade: B"); // Output: "Grade: B"
} else if (marks >= 70) {
  console.log("Grade: C");
} else if (marks >= 60) {
  console.log("Grade: D");
} else {
  console.log("Grade: F");
}

// ============================================================
// PART B: Logical Operators
// ============================================================

// Problem 4: Login System
let username = "admin";
let password = "12345";
if (username === "admin" && password === "12345") {
  console.log("Login successful"); // Output: "Login successful"
} else {
  console.log("Login failed");
}

// -------------------------------------------------------

// Problem 5: Weekend Check
let day = "Monday";
if (day === "Saturday" || day === "Sunday") {
  console.log("Weekend");
} else {
  console.log("Weekday"); // Output: "Weekday"
}

// -------------------------------------------------------

// Problem 6: Ticket Pricing
let ticketAge = 25;
if (ticketAge < 12) {
  console.log("Ticket price: $5");
} else if (ticketAge >= 12 && ticketAge < 60) {
  console.log("Ticket price: $8"); // Output: "Ticket price: $8"
} else {
  console.log("Ticket price: $6");
}

// -------------------------------------------------------

// Problem 7: Free Shipping
let orderTotal = 40;
let isPremium = true;
if (orderTotal > 50 || isPremium === true) {
  console.log("Free shipping"); // Output: "Free shipping"
} else {
  console.log("No free shipping");
}

// ============================================================
// PART C: Nested Conditionals
// ============================================================

// Problem 8: Pass or Fail with Distinction
let examMarks = 75;
if (examMarks >= 33) {
  if (examMarks >= 80) {
    console.log("Pass with distinction");
  } else {
    console.log("Pass"); // Output: "Pass"
  }
} else {
  console.log("Fail");
}

// -------------------------------------------------------

// Problem 9: Temperature and Rain
let temperature = 25;
let isRaining = false;
if (temperature > 30) {
  console.log("Hot day");
} else if (temperature >= 20 && temperature <= 30) {
  if (isRaining) {
    console.log("Pleasant but rainy");
  } else {
    console.log("Perfect weather"); // Output: "Perfect weather"
  }
} else {
  console.log("Cold day");
}

// ============================================================
// PART D: Switch Statement
// ============================================================

// Problem 10: Day of Week
let dayNum = 3;
switch (dayNum) {
  case 1:
    console.log("Monday");
    break;
  case 2:
    console.log("Tuesday");
    break;
  case 3:
    console.log("Wednesday"); // Output: "Wednesday"
    break;
  case 4:
    console.log("Thursday");
    break;
  case 5:
    console.log("Friday");
    break;
  case 6:
    console.log("Saturday");
    break;
  case 7:
    console.log("Sunday");
    break;
  default:
    console.log("Invalid day number");
}

// -------------------------------------------------------

// Problem 11: Traffic Light
let signal = "yellow";
switch (signal) {
  case "red":
    console.log("Stop");
    break;
  case "yellow":
    console.log("Slow down"); // Output: "Slow down"
    break;
  case "green":
    console.log("Go");
    break;
  default:
    console.log("Invalid signal");
}

// -------------------------------------------------------

// Problem 12: Month to Season
let month = 7;
switch (month) {
  case 12:
  case 1:
  case 2:
    console.log("Winter");
    break;
  case 3:
  case 4:
  case 5:
    console.log("Spring");
    break;
  case 6:
  case 7:
  case 8:
    console.log("Summer"); // Output: "Summer"
    break;
  case 9:
  case 10:
  case 11:
    console.log("Fall");
    break;
  default:
    console.log("Invalid month");
}

// ============================================================
// PART E: Truthy and Falsy
// ============================================================

// Problem 13: Username Check
// Empty string "" is falsy in JavaScript
let userName = "";
if (userName) {
  console.log("Welcome " + userName);
} else {
  console.log("Please enter a username"); // Output: "Please enter a username"
}

// -------------------------------------------------------

// Problem 14: Score Check
// 0 is falsy in JavaScript
let score = 0;
if (score) {
  console.log(score);
} else {
  console.log("No score yet"); // Output: "No score yet"
}

// ============================================================
// PART F: Combining Everything
// ============================================================

// Problem 15: Voting Eligibility
let voterAge = 20;
let isCitizen = true;
let hasVoted = false;
if (voterAge >= 18 && isCitizen && !hasVoted) {
  console.log("You can vote"); // Output: "You can vote"
} else {
  console.log("You cannot vote");
}

// -------------------------------------------------------

// Problem 16: Discount Calculator
let total = 120;
let customerIsPremium = false;
let discount = 0;

if (customerIsPremium) {
  discount = 20; // 20% discount
} else if (total > 100) {
  discount = 15; // 15% discount
} else if (total > 50) {
  discount = 10; // 10% discount
} else {
  discount = 0; // No discount
}

let finalAmount = total - (total * discount) / 100;
console.log("Final amount: " + finalAmount); // Output: "Final amount: 102"

// -------------------------------------------------------

// Problem 17: Number Checker (FizzBuzz)
let fizzNum = 15;
if (fizzNum % 3 === 0 && fizzNum % 5 === 0) {
  console.log("FizzBuzz"); // Output: "FizzBuzz"
} else if (fizzNum % 3 === 0) {
  console.log("Fizz");
} else if (fizzNum % 5 === 0) {
  console.log("Buzz");
} else {
  console.log(fizzNum);
}

// ============================================================
// PART G: User Interaction
// (These use prompt() and alert() — run in browser console)
// ============================================================

// Problem 18: Age Input
/*
let userAge = Number(prompt("Enter your age:"));
if (userAge >= 18) {
  alert("You can vote!");
} else {
  alert("You cannot vote yet.");
}
*/

// -------------------------------------------------------

// Problem 19: Simple Calculator
/*
let num1 = Number(prompt("Enter first number:"));
let num2 = Number(prompt("Enter second number:"));
let operator = prompt("Enter operator (+, -, *, /):");
let result;

switch (operator) {
  case "+":
    result = num1 + num2;
    break;
  case "-":
    result = num1 - num2;
    break;
  case "*":
    result = num1 * num2;
    break;
  case "/":
    if (num2 !== 0) {
      result = num1 / num2;
    } else {
      result = "Cannot divide by zero";
    }
    break;
  default:
    result = "Invalid operator";
}

alert("Result: " + result);
*/

// -------------------------------------------------------

// Problem 20: Number Guessing Game
/*
let secretNumber = 7;
let guess = Number(prompt("Guess the secret number:"));

if (guess === secretNumber) {
  alert("Congratulations!");
} else if (guess > secretNumber) {
  alert("Too high!");
} else {
  alert("Too low!");
}
*/

// ============================================================
// PART H: Challenge Problems
// ============================================================

// Problem 21: Golden String
let str = "Amazing";
if ((str[0] === "A" || str[0] === "a") && str.length > 5) {
  console.log("Golden string"); // Output: "Golden string"
} else {
  console.log("Not a golden string");
}

// -------------------------------------------------------

// Problem 22: Largest of Three
let num1 = 45;
let num2 = 67;
let num3 = 52;

if (num1 >= num2 && num1 >= num3) {
  console.log("Largest: " + num1);
} else if (num2 >= num1 && num2 >= num3) {
  console.log("Largest: " + num2); // Output: "Largest: 67"
} else {
  console.log("Largest: " + num3);
}

// -------------------------------------------------------

// Problem 23: Quarterly Months
let quarter = 2;
switch (quarter) {
  case 1:
    console.log("January, February, March");
    break;
  case 2:
    console.log("April, May, June"); // Output: "April, May, June"
    break;
  case 3:
    console.log("July, August, September");
    break;
  case 4:
    console.log("October, November, December");
    break;
  default:
    console.log("Invalid quarter");
}

// -------------------------------------------------------

// Problem 24: Divisibility by 10
/*
let inputNum = Number(prompt("Enter a number:"));
if (inputNum % 10 === 0) {
  console.log("Good");
} else {
  console.log("Bad");
}
*/

// -------------------------------------------------------

// Problem 25: Multiple of 7
let checkNum = 14;
if (checkNum % 7 === 0 && checkNum % 2 === 0) {
  console.log("Special number"); // Output: "Special number" (14 is multiple of 7 AND even)
} else if (checkNum % 7 === 0) {
  console.log("Lucky number");
} else {
  console.log("Regular number");
}
