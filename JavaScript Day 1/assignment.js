// ========================================
// JavaScript Day 1 - Assignment Solutions
// ========================================

// ========================================
// PART A: Variable Declaration and Data Types
// ========================================

// Problem 1: Create Variables
console.log("=== PART A: Problem 1 ===");
let firstName = "Shahzoor";
let age = 20;
let isStudent = true;
let favoriteColor = "Blue";
let numberOfSiblings = 2;

console.log("firstName:", firstName);
console.log("age:", age);
console.log("isStudent:", isStudent);
console.log("favoriteColor:", favoriteColor);
console.log("numberOfSiblings:", numberOfSiblings);

// Problem 2: Type Checking
console.log("\n=== PART A: Problem 2 ===");
console.log("typeof firstName:", typeof firstName);
console.log("typeof age:", typeof age);
console.log("typeof isStudent:", typeof isStudent);
console.log("typeof favoriteColor:", typeof favoriteColor);
console.log("typeof numberOfSiblings:", typeof numberOfSiblings);

// Problem 3: Understanding Undefined and Null
console.log("\n=== PART A: Problem 3 ===");
let score;
console.log("score value:", score);
console.log("typeof score:", typeof score);

let winner = null;
console.log("winner value:", winner);
console.log("typeof winner:", typeof winner);

console.log("Explanation: undefined means a variable is declared but not assigned any value.");
console.log("null is an intentional assignment representing 'no value' or 'empty'.");

// Problem 4: Working with Strings
console.log("\n=== PART A: Problem 4 ===");
let firstName2 = "Shahzoor";
let lastName = "Hassan";
let fullName = firstName2 + " " + lastName;
console.log("fullName:", fullName);

// Problem 5: Type Conversion Challenge
console.log("\n=== PART A: Problem 5 ===");
let a = "5";
let b = 3;
let result = a + b;
console.log("result:", result); // Output: "53"
console.log("typeof result:", typeof result); // Output: string
console.log("Explanation: When adding a string and number, JavaScript converts the number to string and concatenates.");

// ========================================
// PART B: Arithmetic Operations
// ========================================

// Problem 6: Basic Calculator
console.log("\n=== PART B: Problem 6 ===");
let num1 = 45;
let num2 = 12;

let sum = num1 + num2;
let difference = num1 - num2;
let product = num1 * num2;
let quotient = num1 / num2;
let remainder = num1 % num2;

console.log("Sum:", sum);
console.log("Difference:", difference);
console.log("Product:", product);
console.log("Quotient:", quotient);
console.log("Remainder:", remainder);

// Problem 7: Temperature Converter
console.log("\n=== PART B: Problem 7 ===");
let celsius = 25;
let fahrenheit = (celsius * 9/5) + 32;
console.log(celsius + "°C is equal to " + fahrenheit + "°F");

// Problem 8: Circle Calculations
console.log("\n=== PART B: Problem 8 ===");
let radius = 7;
let circumference = (2 * Math.PI * radius).toFixed(2);
let area = (Math.PI * radius * radius).toFixed(2);

console.log("Circumference:", circumference);
console.log("Area:", area);

// Problem 9: Shopping Bill Calculator
console.log("\n=== PART B: Problem 9 ===");
let notebooks = 3 * 45;
let pens = 2 * 15;
let backpack = 850;

let subtotal = notebooks + pens + backpack;
let discount = subtotal * 0.10;
let finalTotal = subtotal - discount;

console.log("Subtotal:", subtotal);
console.log("Discount (10%):", discount);
console.log("Final Total:", finalTotal);

// Problem 10: Even or Odd Checker
console.log("\n=== PART B: Problem 10 ===");
let number = 17;
let evenOrOdd = (number % 2 === 0) ? "Even" : "Odd";
console.log(number + " is " + evenOrOdd);

// ========================================
// PART C: Operator Precedence
// ========================================

// Problem 11: Predict the Output
console.log("\n=== PART C: Problem 11 ===");
let result1 = 10 + 5 * 2;
console.log("a) 10 + 5 * 2 =", result1); // 20 (multiplication first)

let result2 = (10 + 5) * 2;
console.log("b) (10 + 5) * 2 =", result2); // 30 (parentheses first)

let result3 = 20 / 4 + 3 * 2;
console.log("c) 20 / 4 + 3 * 2 =", result3); // 11 (division and multiplication first, then addition)

let result4 = 2 ** 3 + 5;
console.log("d) 2 ** 3 + 5 =", result4); // 13 (exponentiation first, then addition)

let result5 = (8 + 2) / 5 * 3;
console.log("e) (8 + 2) / 5 * 3 =", result5); // 6 (parentheses first, then left to right)

// Problem 12: Fix the Expression
console.log("\n=== PART C: Problem 12 ===");
// Original: let result = 10 + 20 * 5 / 3; (Wrong: gives 43.33)
// Corrected: (10 + 20) * 5 / 3
let resultCorrected = ((10 + 20) * 5) / 3;
console.log("Fixed: ((10 + 20) * 5) / 3 =", resultCorrected); // 50

// Problem 13: Create a Formula
console.log("\n=== PART C: Problem 13 ===");
// Take 15, add 5, multiply by 3, subtract 10, divide by 4
let finalResult = ((15 + 5) * 3 - 10) / 4;
console.log("((15 + 5) * 3 - 10) / 4 =", finalResult); // 10

// ========================================
// PART D: Assignment Operators
// ========================================

// Problem 14: Bank Account Simulation
console.log("\n=== PART D: Problem 14 ===");
let balance = 5000;
console.log("Initial balance:", balance);

balance += 15000; // Salary
console.log("After salary (+15000):", balance);

balance -= 8000; // Rent
console.log("After rent (-8000):", balance);

balance += 5000; // Bonus
console.log("After bonus (+5000):", balance);

balance -= 3000; // Shopping
console.log("After shopping (-3000):", balance);

// Problem 15: Compound Interest
console.log("\n=== PART D: Problem 15 ===");
let amount = 10000;
console.log("Initial amount:", amount);

amount *= 1.10; // Year 1
console.log("After Year 1:", amount);

amount *= 1.10; // Year 2
console.log("After Year 2:", amount);

amount *= 1.10; // Year 3
console.log("After Year 3:", amount);

// ========================================
// PART E: Increment and Decrement Operators
// ========================================

// Problem 16: Pre vs Post Increment
console.log("\n=== PART E: Problem 16 ===");
let x = 10;
let y = x++;
console.log("Post increment - x:", x, "y:", y); // x: 11, y: 10

let c = 10;
let d = ++c;
console.log("Pre increment - c:", c, "d:", d); // c: 11, d: 11

console.log("Explanation: Post-increment (x++) returns the old value before incrementing.");
console.log("Pre-increment (++x) increments first and returns the new value.");

// Problem 17: Countdown Timer
console.log("\n=== PART E: Problem 17 ===");
let countdown = 10;
console.log("Countdown:", countdown--);
console.log("Countdown:", countdown--);
console.log("Countdown:", countdown--);
console.log("Countdown:", countdown--);
console.log("Countdown:", countdown--);
console.log("Countdown:", countdown--);
console.log("Countdown:", countdown--);
console.log("Countdown:", countdown--);
console.log("Countdown:", countdown--);
console.log("Countdown:", countdown--);

// Problem 18: The Tricky Problem
console.log("\n=== PART E: Problem 18 ===");
let num = 5;
let newNum = num++; // num becomes 6, newNum is 5
console.log("After line 2: num =", num, "newNum =", newNum);

newNum = ++num; // num becomes 7, newNum is 7
console.log("After line 3: num =", num, "newNum =", newNum);

// ========================================
// PART F: Working with NaN
// ========================================

// Problem 19: Understanding NaN
console.log("\n=== PART F: Problem 19 ===");
let resultNaN1 = 0 / 0;
console.log("a) 0 / 0 =", resultNaN1); // NaN

let resultNaN2 = "hello" * 5;
console.log("b) 'hello' * 5 =", resultNaN2); // NaN

let resultNaN3 = NaN + 10;
console.log("c) NaN + 10 =", resultNaN3); // NaN

let resultNaN4 = Math.sqrt(-1);
console.log("d) Math.sqrt(-1) =", resultNaN4); // NaN

console.log("e) typeof NaN =", typeof NaN); // "number"

// Problem 20: Detecting NaN
console.log("\n=== PART F: Problem 20 ===");
let value1 = 100;
let value2 = "test" / 2;
let value3 = 0 / 0;
let value4 = "123";

console.log("value1 (100) is NaN?", Number.isNaN(value1)); // false
console.log("value2 ('test' / 2) is NaN?", Number.isNaN(value2)); // true
console.log("value3 (0 / 0) is NaN?", Number.isNaN(value3)); // true
console.log("value4 ('123') is NaN?", Number.isNaN(value4)); // false

// ========================================
// PART G: Real-World Applications (Bonus)
// ========================================

// Problem 21: Grade Calculator
console.log("\n=== PART G: Problem 21 ===");
let math = 85;
let science = 92;
let english = 78;
let history = 88;
let computer = 95;

let averageGrade = (math + science + english + history + computer) / 5;
console.log("Your average grade is: " + averageGrade);

// Problem 22: Age Calculator
console.log("\n=== PART G: Problem 22 ===");
let currentYear = 2024;
let birthYear = 2004;
let age2 = currentYear - birthYear;
console.log("In " + currentYear + ", you are " + age2 + " years old");

// ========================================
// PART H: Challenge Problems (Bonus)
// ========================================

// Problem 23: Swap Values Without a Third Variable
console.log("\n=== PART H: Problem 23 ===");
let swapA = 10;
let swapB = 20;

console.log("Before swap: a =", swapA, "b =", swapB);

// Swap using arithmetic operators
swapA = swapA + swapB; // swapA = 30
swapB = swapA - swapB; // swapB = 10
swapA = swapA - swapB; // swapA = 20

console.log("After swap: a =", swapA, "b =", swapB);

// Problem 24: Digit Sum Calculator
console.log("\n=== PART H: Problem 24 ===");
let digitNumber = 456;

// Extract first digit
let firstDigit = Math.floor(digitNumber / 100);
console.log("First digit:", firstDigit);

// Extract second digit
let secondDigit = Math.floor((digitNumber % 100) / 10);
console.log("Second digit:", secondDigit);

// Extract third digit
let thirdDigit = digitNumber % 10;
console.log("Third digit:", thirdDigit);

// Calculate sum
let digitSum = firstDigit + secondDigit + thirdDigit;
console.log("Sum of digits:", digitSum);

// ========================================
// END OF ASSIGNMENT
// ========================================
