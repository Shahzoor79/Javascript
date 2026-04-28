// ========== ASSIGNMENT 1: Button Click Counter ==========
let clickCounter = 0;
const clickBtn = document.getElementById("clickBtn");
const clickCount = document.getElementById("clickCount");

clickBtn.addEventListener("click", function () {
  clickCounter++;
  clickCount.textContent = `Button clicked ${clickCounter} times`;
  console.log(`Button clicked ${clickCounter} times`);
});

// ========== ASSIGNMENT 2: Traffic Light Simulator ==========
const lightBox = document.querySelector(".light-box");
const redBtn = document.getElementById("redBtn");
const yellowBtn = document.getElementById("yellowBtn");
const greenBtn = document.getElementById("greenBtn");

redBtn.addEventListener("click", function () {
  lightBox.style.backgroundColor = "red";
  console.log("Red light activated");
});

yellowBtn.addEventListener("click", function () {
  lightBox.style.backgroundColor = "yellow";
  console.log("Yellow light activated");
});

greenBtn.addEventListener("click", function () {
  lightBox.style.backgroundColor = "green";
  console.log("Green light activated");
});

// ========== ASSIGNMENT 3: Interactive Card (Mouse Events) ==========
const card = document.querySelector(".card");
const cardHeading = card.querySelector("h2");

card.addEventListener("mouseenter", function () {
  card.style.backgroundColor = "lightblue";
  cardHeading.style.fontSize = "30px";
  card.style.border = "3px solid blue";
  console.log("Mouse entered");
});

card.addEventListener("mouseleave", function () {
  card.style.backgroundColor = "white";
  cardHeading.style.fontSize = "20px";
  card.style.border = "1px solid #ddd";
  console.log("Mouse left");
});

// ========== ASSIGNMENT 4: Double Click Event - Text Highlighter ==========
const para1 = document.getElementById("para1");
const para2 = document.getElementById("para2");
const para3 = document.getElementById("para3");
const paragraphs = [para1, para2, para3];

paragraphs.forEach((para, index) => {
  para.addEventListener("dblclick", function () {
    if (para.style.backgroundColor === "yellow") {
      // Remove highlight
      para.style.backgroundColor = "#f9f9f9";
      para.style.fontWeight = "normal";
      console.log(`Paragraph ${index + 1} highlight removed`);
    } else {
      // Add highlight
      para.style.backgroundColor = "yellow";
      para.style.fontWeight = "bold";
      console.log(`Paragraph ${index + 1} highlighted`);
    }
  });
});

// ========== ASSIGNMENT 5: Using 'this' Keyword - Universal Color Changer ==========
function changeColor() {
  // Generate random color
  const randomColor = "#" + Math.floor(Math.random() * 16777215).toString(16);
  this.style.backgroundColor = randomColor;
  console.log(`${this.tagName} changed to color: ${randomColor}`);
  console.log(`Element text: ${this.innerText}`);
}

// Get all elements with color-changer class
const colorChangers = document.querySelectorAll(".color-changer");
colorChangers.forEach((element) => {
  element.addEventListener("click", changeColor);
});

// ========== ASSIGNMENT 6: Keyboard Events - Key Logger ==========
const keyInput = document.getElementById("keyInput");
const keyDisplay = document.getElementById("keyDisplay");

keyInput.addEventListener("keydown", function (event) {
  keyDisplay.textContent = `You pressed: ${event.key} (Code: ${event.code})`;
  console.log(`Key pressed: ${event.key}, Code: ${event.code}`);
});

// ========== ASSIGNMENT 7: Arrow Key Navigation ==========
const movingBox = document.getElementById("movingBox");
let posX = 100;
let posY = 100;

document.addEventListener("keydown", function (event) {
  switch (event.code) {
    case "ArrowUp":
      posY -= 10;
      movingBox.style.top = posY + "px";
      console.log("Moved up");
      break;
    case "ArrowDown":
      posY += 10;
      movingBox.style.top = posY + "px";
      console.log("Moved down");
      break;
    case "ArrowLeft":
      posX -= 10;
      movingBox.style.left = posX + "px";
      console.log("Moved left");
      break;
    case "ArrowRight":
      posX += 10;
      movingBox.style.left = posX + "px";
      console.log("Moved right");
      break;
  }
});

// ========== ASSIGNMENT 8: Form Events with preventDefault - Login Form ==========
const loginForm = document.getElementById("loginForm");

loginForm.addEventListener("submit", function (event) {
  event.preventDefault();

  const username = document.getElementById("username").value;
  const password = document.getElementById("password").value;

  alert(`Welcome, ${username}!`);
  console.log(`Username: ${username}`);
  console.log(`Password: ${password}`);

  // Clear the form
  loginForm.reset();
});

// ========== ASSIGNMENT 9: Form Validation - Signup Form ==========
const signupForm = document.getElementById("signupForm");

signupForm.addEventListener("submit", function (event) {
  event.preventDefault();

  const email = document.getElementById("email").value;
  const age = parseInt(document.getElementById("age").value);

  let isValid = true;

  // Validate email
  if (!email.includes("@")) {
    alert("Please enter a valid email!");
    isValid = false;
  }

  // Validate age
  if (age < 18) {
    alert("You must be 18 or older!");
    isValid = false;
  }

  // If both valid
  if (isValid) {
    alert("Signup successful!");
    console.log(`Email: ${email}`);
    console.log(`Age: ${age}`);
    signupForm.reset();
  }
});

// ========== ASSIGNMENT 10: Input Event - Tweet Character Counter ==========
const tweetBox = document.getElementById("tweetBox");
const charCounter = document.getElementById("charCounter");
const warning = document.getElementById("warning");

tweetBox.addEventListener("input", function () {
  const charCount = this.value.length;
  charCounter.textContent = `${charCount} / 100 characters`;

  if (charCount > 100) {
    charCounter.style.color = "red";
    warning.textContent = "Warning: You have exceeded 100 characters!";
  } else {
    charCounter.style.color = "black";
    warning.textContent = "";
  }
});

// ========== ASSIGNMENT 11: Change Event vs Input Event - Username Checker ==========
const usernameInput = document.getElementById("username-checker");
const statusDisplay = document.getElementById("status");

// Input event - shows checking while typing
usernameInput.addEventListener("input", function () {
  if (this.value.length > 0) {
    statusDisplay.textContent = "Checking...";
    statusDisplay.style.color = "orange";
  } else {
    statusDisplay.textContent = "Enter a username...";
    statusDisplay.style.color = "black";
  }
});

// Change event - shows result when user finishes typing (leaves field)
usernameInput.addEventListener("change", function () {
  if (this.value.length > 0) {
    statusDisplay.textContent = "Username available!";
    statusDisplay.style.color = "green";
    console.log(`Final username: ${this.value}`);
  }
});

// ========== ASSIGNMENT 12: Complete To-Do List ==========
const todoForm = document.getElementById("todoForm");
const taskInput = document.getElementById("taskInput");
const taskList = document.getElementById("taskList");
const taskCounter = document.getElementById("taskCounter");
let taskCount = 0;

function updateTaskCounter() {
  taskCounter.textContent = `Total tasks: ${taskCount}`;
}

todoForm.addEventListener("submit", function (event) {
  event.preventDefault();

  const taskText = taskInput.value.trim();

  if (taskText === "") {
    alert("Please enter a task!");
    return;
  }

  // Create new list item
  const li = document.createElement("li");
  li.textContent = taskText;

  // Create delete button
  const deleteBtn = document.createElement("button");
  deleteBtn.textContent = "Delete";
  deleteBtn.classList.add("delete-btn");

  // Append delete button to list item
  li.appendChild(deleteBtn);

  // Add mouseenter event to highlight
  li.addEventListener("mouseenter", function () {
    this.style.backgroundColor = "lightgreen";
  });

  // Add mouseleave event to reset
  li.addEventListener("mouseleave", function () {
    this.style.backgroundColor = "#f9f9f9";
  });

  // Add delete functionality
  deleteBtn.addEventListener("click", function () {
    li.remove();
    taskCount--;
    updateTaskCounter();
    console.log(`Task deleted. Remaining tasks: ${taskCount}`);
  });

  // Append to task list
  taskList.appendChild(li);

  // Increment counter
  taskCount++;
  updateTaskCounter();

  // Clear input field
  taskInput.value = "";
  taskInput.focus();

  console.log(`Task added: ${taskText}`);
});

// Initialize task counter
updateTaskCounter();
