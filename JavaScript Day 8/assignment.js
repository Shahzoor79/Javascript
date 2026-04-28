// ================== PART 1: THE THIS KEYWORD ==================

// Question 1: Car Object
const car = {
  brand: "Toyota",
  model: "Camry",
  price: 25000,

  displayInfo() {
    console.log(`Brand: ${this.brand}, Model: ${this.model}, Price: $${this.price}`);
  },

  applyDiscount(percentage) {
    this.price = this.price - (this.price * percentage / 100);
    console.log(`New price after ${percentage}% discount: $${this.price}`);
  }
};

// Test car object
console.log("=== Car Object Test ===");
car.displayInfo();
car.applyDiscount(10);
car.displayInfo();

// Question 2: Student Grade Calculator
const student = {
  name: "John",
  subjects: [
    { name: "Math", marks: 85 },
    { name: "Science", marks: 90 },
    { name: "English", marks: 88 }
  ],

  calculateAverage() {
    const total = this.subjects.reduce((sum, subject) => sum + subject.marks, 0);
    return total / this.subjects.length;
  },

  displayReport() {
    const average = this.calculateAverage();
    console.log(`Student: ${this.name}`);
    console.log(`Average Marks: ${average.toFixed(2)}`);
  }
};

// Test student object
console.log("\n=== Student Grade Calculator Test ===");
student.displayReport();

// ================== PART 2: EXCEPTION HANDLING (TRY-CATCH) ==================

// Question 1: Safe Division Function
function safeDivide(a, b) {
  try {
    if (b === 0) {
      throw new Error("Cannot divide by zero!");
    }
    const result = a / b;
    console.log(`${a} ÷ ${b} = ${result}`);
    return result;
  } catch (error) {
    console.error(`Error: ${error.message}`);
  }
}

// Test safeDivide function
console.log("\n=== Safe Division Function Test ===");
safeDivide(10, 2);
safeDivide(15, 3);
safeDivide(20, 0);
safeDivide(100, 4);

// Question 2: Array Access Validator
function getElement(arr, index) {
  try {
    if (index < 0) {
      throw new Error("Index cannot be negative!");
    }
    if (index >= arr.length) {
      throw new Error("Index out of bounds!");
    }
    const element = arr[index];
    console.log(`Element at index ${index}: ${element}`);
    return element;
  } catch (error) {
    console.error(`Error: ${error.message}`);
  }
}

// Test getElement function
console.log("\n=== Array Access Validator Test ===");
const testArray = [10, 20, 30, 40, 50];
getElement(testArray, 0);
getElement(testArray, 2);
getElement(testArray, 5);
getElement(testArray, -1);
getElement(testArray, 10);

// ================== PART 3: ARROW FUNCTIONS ==================

// Question 1: Temperature Converter
const celsiusToFahrenheit = (celsius) => (celsius * 9 / 5) + 32;
const fahrenheitToCelsius = (fahrenheit) => (fahrenheit - 32) * 5 / 9;

// Test temperature converter
console.log("\n=== Temperature Converter Test ===");
const celsiusTemps = [0, 10, 20, 30, 40];
console.log("Celsius to Fahrenheit conversions:");
const fahrenheitTemps = celsiusTemps.map(celsiusToFahrenheit);
celsiusTemps.forEach((celsius, index) => {
  console.log(`${celsius}°C = ${fahrenheitTemps[index].toFixed(2)}°F`);
});

// Question 2: Array Filter and Transform
const numbers = [12, 5, 8, 21, 16, 3, 18, 9];

const result = numbers
  .filter((num) => num >= 10)
  .map((num) => num * num);

console.log("\n=== Array Filter and Transform Test ===");
console.log("Original array:", numbers);
console.log("Numbers >= 10:", numbers.filter((num) => num >= 10));
console.log("Final result (squared):", result);

// ================== PART 4: TIMING EVENTS (setTimeout & setInterval) ==================

// Question 1: Countdown Timer
function countdownTimer() {
  let count = 10;
  console.log("\n=== Countdown Timer Test ===");

  const interval = setInterval(() => {
    console.log(count);
    if (count === 0) {
      console.log("Time's up!");
      clearInterval(interval);
    }
    count--;
  }, 1000);
}

// Test countdown timer
countdownTimer();

// Question 2: Text Animation
function animateText(text) {
  console.log("\n=== Text Animation Test ===");
  let displayText = "";
  let index = 0;

  const timeout = setInterval(() => {
    displayText += text[index];
    console.log(displayText);
    index++;

    if (index === text.length) {
      clearInterval(timeout);
    }
  }, 200);
}

// Test text animation (uncomment to see the animation)
// animateText("Hello");

// ================== PART 5: THIS WITH ARROW FUNCTIONS ==================

// Question 1: Timer with Context
const timer = {
  seconds: 0,
  intervalId: null,

  start() {
    console.log("\n=== Timer with Context Test ===");
    console.log("Starting timer...");
    this.intervalId = setInterval(() => {
      this.seconds++;
      console.log(`Seconds: ${this.seconds}`);
    }, 1000);
  },

  stop() {
    clearInterval(this.intervalId);
    console.log("Timer stopped");
  },

  reset() {
    this.seconds = 0;
    console.log("Timer reset to 0");
  }
};

// Note: Uncomment to test the timer (it will run indefinitely until stopped)
// timer.start();
// setTimeout(() => timer.stop(), 5000);

// Question 2: Delayed Greeting System
const person = {
  firstName: "John",
  lastName: "Doe",

  greet() {
    setTimeout(() => {
      console.log(`Hello, ${this.firstName} ${this.lastName}`);
    }, 2000);
  }
};

// Test delayed greeting system
console.log("\n=== Delayed Greeting System Test ===");
console.log("Greeting will appear in 2 seconds...");
person.greet();

