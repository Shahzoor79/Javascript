// =====================
// PART A: FOR LOOP BASICS
// =====================

// 1. Print Numbers 1–10
for (let i = 1; i <= 10; i++) {
  console.log(i);
}

// 2. Even Numbers 2–20
for (let i = 2; i <= 20; i += 2) {
  console.log(i);
}

// 3. Countdown
for (let i = 10; i >= 1; i--) {
  console.log(i);
}
console.log("Blast off!");

// 4. Multiplication Table of 7
for (let i = 1; i <= 10; i++) {
  console.log(`7 × ${i} = ${7 * i}`);
}

// 5. Sum of 1–20
let sum = 0;
for (let i = 1; i <= 20; i++) {
  sum += i;
}
console.log("Sum:", sum);

// =====================
// PART B: NESTED LOOPS
// =====================

// 6. Number Grid
for (let i = 1; i <= 4; i++) {
  let row = "";
  for (let j = 1; j <= 4; j++) {
    row += j + " ";
  }
  console.log(row);
}

// 7. Star Pattern
for (let i = 1; i <= 5; i++) {
  let stars = "";
  for (let j = 1; j <= i; j++) {
    stars += "* ";
  }
  console.log(stars);
}

// =====================
// PART C: WHILE & DO-WHILE
// =====================

// 8. While Loop (1–5)
let i = 1;
while (i <= 5) {
  console.log(i);
  i++;
}

// 9. Sum Until ≥ 50
let total = 0;
let num = 1;
let count = 0;

while (total < 50) {
  total += num;
  num++;
  count++;
}
console.log("Final sum:", total);
console.log("Numbers added:", count);

// 10. do...while Menu (Browser only)
let input;
do {
  input = prompt("Menu: Type 'hello' or 'exit'");
  if (input === "hello") {
    console.log("Hello to you too!");
  } else if (input === "exit") {
    console.log("Goodbye!");
  }
} while (input !== "exit");

// =====================
// PART D: BREAK & CONTINUE
// =====================

// 11. Break (Divisible by 3 & 5)
for (let i = 1; i <= 100; i++) {
  if (i % 3 === 0 && i % 5 === 0) {
    console.log("First number divisible by both 3 and 5:", i);
    break;
  }
}

// 12. Continue (Skip 3,6,9)
for (let i = 1; i <= 10; i++) {
  if (i === 3 || i === 6 || i === 9) continue;
  console.log(i);
}

// =====================
// PART E: ARRAY ITERATION
// =====================

// 13. Print Cities
let cities = ["Mumbai", "Delhi", "Bangalore", "Chennai", "Kolkata"];
for (let i = 0; i < cities.length; i++) {
  console.log(`${i}: ${cities[i]}`);
}

// 14. Sum of Array
let numbers = [10, 25, 30, 45, 20];
let totalSum = 0;
for (let i = 0; i < numbers.length; i++) {
  totalSum += numbers[i];
}
console.log("Sum:", totalSum);

// 15. Max in Array
let scores = [78, 92, 85, 99, 88, 76];
let max = scores[0];

for (let i = 1; i < scores.length; i++) {
  if (scores[i] > max) {
    max = scores[i];
  }
}
console.log("Maximum score:", max);

// 16. Nested Array
let teams = [
  ["Alice", "Bob"],
  ["Charlie", "David"],
  ["Eve", "Frank"]
];

for (let i = 0; i < teams.length; i++) {
  for (let j = 0; j < teams[i].length; j++) {
    console.log(teams[i][j]);
  }
}

// =====================
// PART F: FOR...OF LOOP
// =====================

// 17. Fruits
let fruits = ["Apple", "Banana", "Orange", "Mango"];
for (let fruit of fruits) {
  console.log(fruit);
}

// 18. String Characters
let word = "LOOP";
for (let char of word) {
  console.log(char);
}

// 19. Count Vowels
let sentence = "JavaScript is awesome";
let vowelCount = 0;

for (let char of sentence.toLowerCase()) {
  if ("aeiou".includes(char)) {
    vowelCount++;
  }
}
console.log("Number of vowels:", vowelCount);

// =====================
// PART G: CHALLENGE
// =====================

// 20. FizzBuzz
for (let i = 1; i <= 30; i++) {
  if (i % 3 === 0 && i % 5 === 0) {
    console.log("FizzBuzz");
  } else if (i % 3 === 0) {
    console.log("Fizz");
  } else if (i % 5 === 0) {
    console.log("Buzz");
  } else {
    console.log(i);
  }
}

// 21. Reverse Array (No reverse())
let original = [10, 20, 30, 40, 50];
let reversed = [];

for (let i = original.length - 1; i >= 0; i--) {
  reversed.push(original[i]);
}

console.log("Reversed array:", reversed);