// =====================
// SECTION 1: STRING METHODS
// =====================
let userInput = "   HeLLo JaVaScRiPt   ";
let cleanInput = userInput.trim().toLowerCase();

console.log("Original:", userInput);
console.log("Cleaned:", cleanInput);

let email = "  USER@EXAMPLE.COM  ";
let formattedEmail = email.trim().toLowerCase();
console.log("Formatted Email:", formattedEmail);

// =====================
// SECTION 2: indexOf()
// =====================
let sentence = "JavaScript is awesome and JavaScript is fun";

console.log("Position of 'awesome':", sentence.indexOf("awesome"));
console.log("First 'JavaScript':", sentence.indexOf("JavaScript"));
console.log("Find 'Python':", sentence.indexOf("Python"));

let message = "Welcome to coding class";
if (message.indexOf("coding") !== -1) {
  console.log("Found coding!");
} else {
  console.log("Coding not found");
}

// =====================
// SECTION 3: METHOD CHAINING
// =====================
let rawData = "   MESSY iNpuT   ";
let processedData = rawData.trim().toLowerCase();

console.log(rawData, processedData);

let password = "  MyP@ssw0rd123  ";
let securePassword = password.trim().toUpperCase().slice(0, 8);
console.log("Secure Password:", securePassword);

// =====================
// SECTION 4: SLICE
// =====================
let fullName = "Alexander Hamilton";
let firstName = fullName.slice(0, 9);
let lastName = fullName.slice(10);

console.log(firstName, lastName);

let phone = "9876543210";
let areaCode = phone.slice(0, 3);
let lastFour = phone.slice(-4);

console.log(`Area code: ${areaCode}, Last four: ${lastFour}`);

// =====================
// SECTION 5: REPLACE
// =====================
let announcement = "The event will happen on Monday and Monday only";
let updatedAnnouncement = announcement.replace("Monday", "Friday");

console.log(announcement);
console.log(updatedAnnouncement);

let template = "Hello NAME, welcome to our website";
let personalizedMessage = template.replace("NAME", "Alice");
console.log(personalizedMessage);

// =====================
// SECTION 6: BASIC ARRAYS
// =====================
let colors = ["red", "green", "blue", "yellow"];
console.log(colors);
console.log(colors[0]);
console.log(colors[colors.length - 1]);
console.log(colors.length);

let scores = [85, 92, 78, 90, 88];
console.log(scores[2]);
scores[0] = 95;
console.log(scores);
console.log(scores[0] + scores[1]);

// =====================
// SECTION 7: ARRAY METHODS
// =====================
let playlist = [];
playlist.push("Song1");
playlist.push("Song2");
let removedSong = playlist.pop();
playlist.unshift("Song0");

console.log(playlist, removedSong);

let queue = ["First", "Second", "Third"];
let served1 = queue.shift();
queue.push("Fourth");
let served2 = queue.shift();

console.log(queue);
console.log("Served:", served1, served2);

// =====================
// SECTION 8: SEARCH METHODS
// =====================
let fruits = ["apple", "banana", "mango", "orange", "banana"];

console.log(fruits.indexOf("mango"));
console.log(fruits.indexOf("banana"));
console.log(fruits.indexOf("grape"));

let inventory = ["laptop", "mouse", "keyboard", "monitor"];

console.log(inventory.includes("mouse") ? "Mouse is available" : "Mouse not available");
console.log(inventory.includes("printer") ? "Printer is available" : "Printer not available");

// =====================
// SECTION 9: CONCAT & REVERSE
// =====================
let morningClasses = ["Math", "English", "Science"];
let afternoonClasses = ["History", "Art", "PE"];

let fullSchedule = morningClasses.concat(afternoonClasses);
console.log(fullSchedule, fullSchedule.length);

let numbers = [1, 2, 3, 4, 5];
numbers.reverse();
console.log(numbers);

// =====================
// SECTION 10: SPLICE
// =====================
let months = ["Jan", "Feb", "Mar", "May", "Jun"];
months.splice(3, 0, "Apr");
console.log(months);

let students = ["Alice", "Bob", "Charlie", "David", "Eve"];
students.splice(2, 1);
students.splice(2, 0, "Frank", "Grace");
console.log(students);

// =====================
// SECTION 11: REFERENCES
// =====================
let original = [1, 2, 3];
let reference = original;

reference[0] = 99;
console.log(original, reference);
// Same array reference

let arr1 = [1, 2, 3];
let arr2 = [1, 2, 3];
console.log(arr1 == arr2);
console.log(arr1 === arr2);
// false because different references

// =====================
// SECTION 12: NESTED ARRAYS
// =====================
let board = [
  ["X", "O", "X"],
  ["O", "X", "O"],
  ["X", "O", "X"]
];

console.log(board[0][1]);
console.log(board[2][2]);
board[1][1] = "O";
console.log(board);

let studentScores = [
  ["Alice", 85, 90, 92],
  ["Bob", 78, 85, 88],
  ["Charlie", 92, 88, 95]
];

console.log(studentScores[0][2]);
console.log(studentScores[2][0]);

let bobAvg = (studentScores[1][1] + studentScores[1][2] + studentScores[1][3]) / 3;
console.log("Bob Avg:", bobAvg);

studentScores[1][1] = 82;
console.log(studentScores);

// =====================
// DAY 4.1 ADVANCED
// =====================

// SLICE
let nums = [10, 20, 30, 40, 50, 60, 70];
console.log(nums.slice(2, 5));
console.log(nums.slice(-3));

// SPLICE
let colors2 = ["red", "green", "blue", "yellow", "purple", "orange"];
let removed = colors2.splice(2, 2);
console.log(removed, colors2);

// SORT
let fruits2 = ["banana", "apple", "mango", "cherry", "orange"];
console.log(fruits2.sort());

let nums2 = [5, 10, 1, 100, 25];
console.log(nums2.sort());

let scores2 = [78, 92, 85, 88, 95, 73];
scores2.sort((a, b) => a - b);
console.log(scores2);

scores2.sort((a, b) => b - a);
console.log(scores2);

// JOIN
let words = ["JavaScript", "is", "awesome"];
console.log(words.join(" "));
console.log(words.join("-"));
console.log(words.join(""));

// toString
let arr = [1, 2, 3];
console.log(arr.toString(), typeof arr.toString());

// Array.isArray
console.log(Array.isArray([1, 2, 3]));
console.log(Array.isArray("hello"));

// COPY vs REF
let orig = [1, 2, 3];
let ref = orig;
let copy = orig.slice();

ref[0] = 99;
copy[0] = 88;

console.log(orig, ref, copy);

// PRACTICAL
let cart = [];
cart.push("Laptop", "Mouse", "Keyboard");
console.log(cart.length);
console.log(cart.pop());
console.log(cart.join(", "));

// HIGH SCORES
let highScores = [150, 200, 180, 220, 190];
highScores.sort((a, b) => b - a);
console.log(highScores[0]);
console.log("Top 3:", highScores.slice(0, 3).join(" | "));