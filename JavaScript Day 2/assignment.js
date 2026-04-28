// ========================================
// JavaScript Day 2 - Assignment Solutions
// ========================================

// ========================================
// PART A: Identifiers and Naming
// ========================================

// Problem 1: Valid or Invalid?
console.log("=== PART A: Problem 1 - Valid or Invalid ===");
console.log("a) firstName - Valid (✓) - starts with letter, camelCase");
console.log("b) 2ndPlace - Invalid (✗) - cannot start with a number");
console.log("c) user_email - Valid (✓) - underscore allowed, though snake_case not standard");
console.log("d) total--price - Invalid (✗) - contains special characters (dash)");
console.log("e) $amount - Valid (✓) - $ allowed as first character");
console.log("f) my variable - Invalid (✗) - spaces not allowed in identifiers");
console.log("g) _privateData - Valid (✓) - underscore prefix is allowed");
console.log("h) let - Invalid (✗) - reserved keyword, cannot be used as variable");

// Problem 2: Fix the Variable Names
console.log("\n=== PART A: Problem 2 - Fix Variable Names ===");
let userName = "Alice"; // Fixed from "user name"
let firstPrize = 1000; // Fixed from "1stprize"
let totalCost = 250; // Fixed from "total--cost"
let userAge = 25; // Fixed from "USERAGE"

console.log("1. let userName = 'Alice';");
console.log("2. let firstPrize = 1000;");
console.log("3. let totalCost = 250;");
console.log("4. let userAge = 25;");

// Problem 3: Naming Convention Practice
console.log("\n=== PART A: Problem 3 - Naming Convention Practice ===");
let userEmail = "john@example.com"; // email address
let isLoggedIn = true; // whether user is logged in
const maxAttempts = 3; // maximum number of attempts
let finalGrade = 85; // student's final grade
let productPrice = 99.99; // product's price in dollars

console.log("userEmail:", userEmail);
console.log("isLoggedIn:", isLoggedIn);
console.log("maxAttempts:", maxAttempts);
console.log("finalGrade:", finalGrade);
console.log("productPrice:", productPrice);

// ========================================
// PART B: Booleans and Data Types
// ========================================

// Problem 4: Boolean Practice
console.log("\n=== PART B: Problem 4 - Boolean Practice ===");
let isRaining = false; // "is it raining?"
let isAdult = true; // "is the user an adult?" (age >= 18)
let passwordMatches = false; // "does the password match?"

console.log("isRaining:", isRaining);
console.log("isAdult:", isAdult);
console.log("passwordMatches:", passwordMatches);

// Problem 5: Dynamic Typing
console.log("\n=== PART B: Problem 5 - Dynamic Typing ===");
let x = 10;
console.log("typeof 10:", typeof x); // "number"

x = "Hello";
console.log("typeof 'Hello':", typeof x); // "string"

x = true;
console.log("typeof true:", typeof x); // "boolean"

// ========================================
// PART C: Strings and Indexing
// ========================================

// Problem 6: String Indexing
console.log("\n=== PART C: Problem 6 - String Indexing ===");
let language = "JavaScript";

console.log("First character [0]:", language[0]); // "J"
console.log("Character at index 4:", language[4]); // "S"
console.log("Last character [" + (language.length - 1) + "]:", language[language.length - 1]); // "t"
console.log("Length of string:", language.length); // 10

// Problem 7: String Creation
console.log("\n=== PART C: Problem 7 - String Creation ===");
let message1 = "Hello World"; // Double quotes
let message2 = "It's a sunny day"; // Single quotes (with apostrophe)
let message3 = 'He said, "Hello!"'; // Single quotes with double quotes inside

console.log("message1:", message1);
console.log("message2:", message2);
console.log("message3:", message3);

// ========================================
// PART D: Template Literals
// ========================================

// Problem 8: String Concatenation
console.log("\n=== PART D: Problem 8 - String Concatenation ===");
let firstName = "John";
let lastName = "Doe";

let fullName = firstName + " " + lastName;
console.log("fullName:", fullName); // "John Doe"

let greeting = "Hello, " + fullName + "!";
console.log("greeting:", greeting); // "Hello, John Doe!"

let age = 25;
let info = firstName + " is " + age + " years old";
console.log("info:", info); // "John is 25 years old"

// Problem 9: Convert to Template Literals
console.log("\n=== PART D: Problem 9 - Template Literals ===");
let studentName = "Alice";
let studentScore = 95;
let messageTL = `Student ${studentName} scored ${studentScore} points.`;
console.log("messageTL:", messageTL);

let productItem = "Laptop";
let productPrice = 999;
let productQuantity = 2;
let productTotal = productPrice * productQuantity;
let receiptTL = `Item: ${productItem}, Quantity: ${productQuantity}, Total: $${productTotal}`;
console.log("receiptTL:", receiptTL);

// Problem 10: Template Literal Practice
console.log("\n=== PART D: Problem 10 - Template Literal Practice ===");
let weatherCity = "Paris";
let weatherTemp = 25;
let weatherTL = `The temperature in ${weatherCity} is ${weatherTemp} degrees.`;
console.log("weatherTL:", weatherTL);

let greetingHour = 14;
let greetingUser = "Bob";
let greetingTL = `Good afternoon, ${greetingUser}! It's ${greetingHour}:00.`;
console.log("greetingTL:", greetingTL);

// ========================================
// PART E: Null and Undefined
// ========================================

// Problem 11: Null vs Undefined
console.log("\n=== PART E: Problem 11 - Null vs Undefined ===");
let scoreUndefined;
console.log("Declared but not assigned - scoreUndefined:", scoreUndefined); // undefined

let winner = null;
console.log("Intentionally set as empty - winner:", winner); // null

let user = { name: "Alice" };
console.log("Accessing non-existent property - user.age:", user.age); // undefined

console.log("Explanation: undefined = declared but no value assigned; null = intentionally set as empty");

// ========================================
// PART F: Comparison Operators
// ========================================

// Problem 12: Predict the Output
console.log("\n=== PART F: Problem 12 - Comparison Predictions ===");
console.log("10 > 5:", 10 > 5); // true
console.log("3 < 2:", 3 < 2); // false
console.log("5 >= 5:", 5 >= 5); // true
console.log("8 <= 10:", 8 <= 10); // true
console.log("7 != 7:", 7 != 7); // false
console.log("15 > 20:", 15 > 20); // false

// Problem 13: Write Comparisons
console.log("\n=== PART F: Problem 13 - Write Comparisons ===");
let userAge3 = 18;
console.log("Is age >= 18?", userAge3 >= 18); // true

let tempCheck = 30;
console.log("Is temperature > 25?", tempCheck > 25); // true

let scoreCheck = 75;
console.log("Is score < 60?", scoreCheck < 60); // false

// ========================================
// PART G: Loose vs Strict Equality
// ========================================

// Problem 14: == vs ===
console.log("\n=== PART G: Problem 14 - Loose vs Strict Equality ===");
console.log("5 == 5:", 5 == 5); // true
console.log("5 === 5:", 5 === 5); // true
console.log("5 == '5':", 5 == "5"); // true (loose equality, type coercion)
console.log("5 === '5':", 5 === "5"); // false (strict equality, different types)
console.log("true == 1:", true == 1); // true (loose equality)
console.log("true === 1:", true === 1); // false (strict equality)
console.log("0 == false:", 0 == false); // true (loose equality)
console.log("0 === false:", 0 === false); // false (strict equality)

// Problem 15: Fix the Code
console.log("\n=== PART G: Problem 15 - Fix with Strict Equality ===");
let userInput = "10";
if (userInput === 10) {
  console.log("Input is 10 (strict)");
} else {
  console.log("Input is NOT 10 (strict) - Correct! Input is string '10', not number 10");
}

// ========================================
// PART H: String Comparison
// ========================================

// Problem 16: String Comparison Prediction
console.log("\n=== PART H: Problem 16 - String Comparison ===");
console.log("'a' > 'A':", "a" > "A"); // true (lowercase > uppercase in ASCII)
console.log("'b' < 'c':", "b" < "c"); // true
console.log("'apple' < 'banana':", "apple" < "banana"); // true
console.log("'Z' < 'a':", "Z" < "a"); // true (uppercase < lowercase)
console.log("'10' < '2':", "10" < "2"); // true (lexicographic comparison: "1" < "2")

console.log("\nExplanation: '10' < '2' is true because it compares character by character.");
console.log("'1' comes before '2' in ASCII, so entire string '10' < '2'");

// Problem 17: Case-Insensitive Comparison
console.log("\n=== PART H: Problem 17 - Case-Insensitive Comparison ===");
let caseStr1 = "Hello";
let caseStr2 = "HELLO";
let isSameIgnoreCase = caseStr1.toLowerCase() === caseStr2.toLowerCase();
console.log("caseStr1.toLowerCase() === caseStr2.toLowerCase():", isSameIgnoreCase); // true

// ========================================
// PART I: Practical Challenges
// ========================================

// Problem 18: User Greeting
console.log("\n=== PART I: Problem 18 - User Greeting ===");
let greetingUserName = "Sarah";
let greetingHour2 = 9; // 9 AM
let greetingMsg = `Good morning, ${greetingUserName}!`;
console.log(greetingMsg);

// Problem 19: Age Checker
console.log("\n=== PART I: Problem 19 - Age Checker ===");
let checkUserAge = 16;
let checkMinimumAge = 18;
let isOldEnough = checkUserAge >= checkMinimumAge;
console.log("Is user old enough?", isOldEnough); // false

// Problem 20: Email Validator
console.log("\n=== PART I: Problem 20 - Email Validator ===");
let email = "alice@example.com";
let firstCharEmail = email[0];
let isValidEmail = firstCharEmail >= "a" && firstCharEmail <= "z";
console.log("First character:", firstCharEmail);
console.log("Is valid email (starts with lowercase letter)?", isValidEmail); // true

// Problem 21: String Builder
console.log("\n=== PART I: Problem 21 - String Builder ===");
let buildProductName = "Wireless Mouse";
let buildProductPrice = 29.99;
let buildInStock = true;
let descriptionProduct = `Product: ${buildProductName} | Price: $${buildProductPrice} | In Stock: ${buildInStock}`;
console.log(descriptionProduct);

// Problem 22: Initial Generator
console.log("\n=== PART I: Problem 22 - Initial Generator ===");
let initFirstName = "John";
let initMiddleName = "Robert";
let initLastName = "Smith";
let initials = `${initFirstName[0]}.${initMiddleName[0]}.${initLastName[0]}.`;
console.log("Initials:", initials); // "J.R.S."

// ========================================
// PART J: Debugging Practice
// ========================================

// Problem 23: Find and Fix Errors
console.log("\n=== PART J: Problem 23 - Find and Fix Errors ===");
console.log("Original code had errors:");
console.log("1. let 1stPlace = 'Gold'; - ERROR: identifiers can't start with numbers");
console.log("2. let user name = 'Alice'; - ERROR: spaces not allowed in identifiers");
console.log("3. let total--cost = 100; - ERROR: special characters (--) not allowed");
console.log("4. if (age = 18) - ERROR: using = (assignment) instead of === (comparison)");
console.log("5. let message = 'It's a beautiful day'; - ERROR: single quote with apostrophe needs escape");

console.log("\nCorrected code:");
let correctedPlace = "Gold";
let correctedUserName = "Alice";
let correctedTotalCost = 100;
let correctedAge = 18;
if (correctedAge === 18) {
  console.log("You can vote");
}
let correctedMessage = "It's a beautiful day"; // or use double quotes

// Problem 24: Logic Error
console.log("\n=== PART J: Problem 24 - Logic Error ===");
console.log("Original code problem: userInput is '25' (string), but comparing with === 25 (number)");
console.log("Strict equality fails because types don't match.");

let validateUserInput = "25";
if (validateUserInput === "25") { // Changed to compare string with string
  console.log("Input is correct (fixed)");
} else {
  console.log("Input is incorrect");
}

// ========================================
// BONUS CHALLENGE: Password Validator
// ========================================

// Problem 25: Password Validator
console.log("\n=== BONUS: Problem 25 - Password Validator ===");
let validatePassword = "Pass123";

// Check 1: Password length is at least 6 characters
let pwdLongEnough = validatePassword.length >= 6;
console.log("Password is long enough:", pwdLongEnough); // true

// Check 2: First character is uppercase (between 'A' and 'Z')
let pwdStartsWithUppercase = validatePassword[0] >= "A" && validatePassword[0] <= "Z";
console.log("Starts with uppercase:", pwdStartsWithUppercase); // true

// Check 3: Last character is a digit (between '0' and '9')
let pwdLastChar = validatePassword[validatePassword.length - 1];
let pwdEndsWithNumber = pwdLastChar >= "0" && pwdLastChar <= "9";
console.log("Ends with number:", pwdEndsWithNumber); // true

// Overall password validation
let pwdIsValid = pwdLongEnough && pwdStartsWithUppercase && pwdEndsWithNumber;
console.log("Overall password is valid:", pwdIsValid); // true

// ========================================
// END OF ASSIGNMENT
// ========================================
console.log("\n=== Assignment Complete! ===");
