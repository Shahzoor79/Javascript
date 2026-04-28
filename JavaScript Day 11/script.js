// ========== Part 1: Manipulating Attributes ==========

// Task 1.1: Change Featured Image
// When a user clicks on any thumbnail image, update the featured image
const thumbnails = document.querySelectorAll(".thumbnail");
thumbnails.forEach((thumbnail) => {
  thumbnail.addEventListener("click", function () {
    const featuredImage = document.getElementById("featured-image");
    featuredImage.src = this.src;
    featuredImage.alt = this.alt;
  });
});

// Task 1.2: Update Image ID
// Change the featured image's id from "featured-image" to "main-display"
const featuredImg = document.getElementById("featured-image");
featuredImg.id = "main-display";
console.log("New ID:", document.getElementById("main-display").id);

// Task 1.3: Dynamic Link Creation
// Add a custom data attribute to the gallery title
const galleryTitle = document.getElementById("gallery-title");
galleryTitle.setAttribute("data-gallery-id", "gallery-001");
console.log("Gallery ID:", galleryTitle.getAttribute("data-gallery-id"));

// ========== Part 2: Manipulating Styles ==========

// Task 2.1: Style the Title
// Style the gallery title when page loads
window.addEventListener("load", function () {
  const title = document.getElementById("gallery-title");
  title.style.color = "#007bff";
  title.style.textAlign = "center";
  title.style.borderBottom = "3px solid #007bff";
  title.style.paddingBottom = "10px";
});

// Task 2.2: Hover Effect Simulation
// Create a button that applies special styles to featured image
const hoverEffectBtn = document.getElementById("hover-effect-btn");
hoverEffectBtn.addEventListener("click", function () {
  const featuredImage = document.getElementById("main-display");
  featuredImage.style.border = "5px solid gold";
  featuredImage.style.boxShadow = "0 8px 16px rgba(0,0,0,0.3)";
});

// Task 2.3: Dynamic Caption Styling
// Toggle caption font size and weight
const toggleCaptionBtn = document.getElementById("toggle-caption-btn");
let isCaptionEnlarged = false;

toggleCaptionBtn.addEventListener("click", function () {
  const caption = document.getElementById("image-caption");

  if (!isCaptionEnlarged) {
    caption.style.fontSize = "20px";
    caption.style.fontWeight = "bold";
    isCaptionEnlarged = true;
  } else {
    caption.style.fontSize = "16px";
    caption.style.fontWeight = "normal";
    isCaptionEnlarged = false;
  }
});

// ========== Part 3: Using classList ==========

// Task 3.1: Highlight Active Thumbnail
// When a thumbnail is clicked, highlight it with the active-thumb class
const allThumbnails = document.querySelectorAll(".thumbnail");
allThumbnails.forEach((thumbnail) => {
  thumbnail.addEventListener("click", function () {
    // Remove active-thumb class from all thumbnails
    allThumbnails.forEach((thumb) => {
      thumb.classList.remove("active-thumb");
    });
    // Add active-thumb class to clicked thumbnail
    this.classList.add("active-thumb");
  });
});

// Task 3.2: Toggle Caption Visibility
// Use the toggle-caption button to show/hide caption
toggleCaptionBtn.addEventListener("click", function () {
  const caption = document.getElementById("image-caption");
  caption.classList.toggle("hidden");
});

// Task 3.3: Highlight Important Info
// Add a button to toggle highlight class on info section
const highlightInfoBtn = document.getElementById("highlight-info-btn");
highlightInfoBtn.addEventListener("click", function () {
  const infoSection = document.getElementById("info-section");
  infoSection.classList.toggle("highlight");
});

// Task 3.4: Check for Class
// Check if featured image has the featured-img class
const featuredImage = document.getElementById("main-display");
const hasClass = featuredImage.classList.contains("featured-img");
console.log("Featured image has featured-img class:", hasClass);

// ========== Part 4: DOM Navigation ==========

// Task 4.1: Find Parent Container
// Select a thumbnail and navigate to its parent
const firstThumbnail = document.querySelector(".thumbnail");
const parentContainer = firstThumbnail.parentElement;
console.log("Parent container ID:", parentContainer.id);

// Task 4.2: Access All Thumbnails
// Get all children of the thumbnail container
const thumbnailContainer = document.getElementById("thumbnails");
const allChildren = thumbnailContainer.children;
console.log("Total thumbnail children:", allChildren.length);

// Task 4.3: Navigate Between Siblings
// Find featured image's next sibling (caption paragraph)
const mainDisplay = document.getElementById("main-display");
const captionParagraph = mainDisplay.nextElementSibling;
captionParagraph.style.color = "#28a745";

// Task 4.4: Update Parent from Child
// Select first info list item and update its parent
const firstInfoItem = document.querySelector("#info-list li");
const infoList = firstInfoItem.parentElement;
infoList.style.listStyleType = "square";

// ========== Part 5: Adding Elements ==========

// Store default images for reset functionality
const defaultImages = [
  {
    src: "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=150",
    alt: "Mountains",
  },
  {
    src: "https://images.unsplash.com/photo-1469474968028-56623f02e42e?w=150",
    alt: "Forest",
  },
  {
    src: "https://images.unsplash.com/photo-1447752875215-b2761acb3c5d?w=150",
    alt: "Field",
  },
];

let imageCount = 3;

// Task 5.1: Add New Thumbnail
// When "Add New Image" button is clicked, add a new thumbnail
const addImageBtn = document.getElementById("add-image-btn");
addImageBtn.addEventListener("click", function () {
  const newImg = document.createElement("img");
  newImg.src =
    "https://images.unsplash.com/photo-1441974231531-c6227db76b6e?w=150";
  newImg.alt = "New Nature";
  newImg.classList.add("thumbnail");

  // Append to thumbnail container
  document.getElementById("thumbnails").appendChild(newImg);

  // Add click handler to new thumbnail
  attachThumbnailHandler(newImg);

  imageCount++;
  updateImageCounter();
});

// Helper function to attach click handler to thumbnails
function attachThumbnailHandler(thumbnail) {
  thumbnail.addEventListener("click", function () {
    const mainDisplay = document.getElementById("main-display");
    mainDisplay.src = this.src;
    mainDisplay.alt = this.alt;

    // Update active thumbnail
    document.querySelectorAll(".thumbnail").forEach((thumb) => {
      thumb.classList.remove("active-thumb");
    });
    this.classList.add("active-thumb");
  });
}

// Task 5.2: Add Image Counter
// Create and insert image counter paragraph after title
const imageCounter = document.createElement("p");
imageCounter.id = "image-counter";
imageCounter.textContent = "Total Images: 3";
imageCounter.style.fontStyle = "italic";
imageCounter.style.color = "#666";

const galleryTitleElement = document.getElementById("gallery-title");
galleryTitleElement.insertAdjacentElement("afterend", imageCounter);

// Helper function to update image counter
function updateImageCounter() {
  const counter = document.getElementById("image-counter");
  const totalThumbnails = document.querySelectorAll(".thumbnail").length;
  counter.textContent = `Total Images: ${totalThumbnails}`;

  // Also update info list
  const infoListItems = document.querySelectorAll("#info-list li");
  infoListItems[0].textContent = `Total Images: ${totalThumbnails}`;
}

// Task 5.3: Add Category Badge
// Create and insert category badge inside the h1
const categoryBadge = document.createElement("span");
categoryBadge.textContent = " [Nature]";
categoryBadge.style.fontSize = "16px";
categoryBadge.style.color = "#6c757d";

const title = document.getElementById("gallery-title");
title.insertAdjacentElement("beforeend", categoryBadge);

// Task 5.4: Prepend Info Item
// Add "Created: 2024" to the START of the info list
const newInfoItem = document.createElement("li");
newInfoItem.textContent = "Created: 2024";

const infoListElement = document.getElementById("info-list");
infoListElement.prepend(newInfoItem);

// ========== Part 6: Removing Elements ==========

// Task 6.1: Remove Last Thumbnail
// Create a button to remove last thumbnail
const removeLastBtn = document.getElementById("remove-last-btn");
removeLastBtn.addEventListener("click", function () {
  const lastThumbnail = document.querySelector(".thumbnail:last-child");
  if (lastThumbnail) {
    lastThumbnail.remove();
    imageCount--;
    updateImageCounter();
  }
});

// Task 6.2: Clear All Info
// Create a button to remove entire info section
const clearInfoBtn = document.getElementById("clear-info-btn");
clearInfoBtn.addEventListener("click", function () {
  const infoSection = document.getElementById("info-section");
  infoSection.remove();
});

// Task 6.3: Delete Specific Item
// Remove the second item from info list
const infoListItems = document.querySelectorAll("#info-list li");
if (infoListItems.length > 1) {
  const secondItem = infoListItems[1];
  const infoList = secondItem.parentElement;
  infoList.removeChild(secondItem);
}

// ========== BONUS CHALLENGES ==========

// Bonus 1: Image Counter Update
// Already implemented with updateImageCounter() function above

// Bonus 2: Reset Gallery
// Create a "Reset Gallery" button
const resetGalleryBtn = document.getElementById("reset-gallery-btn");
resetGalleryBtn.addEventListener("click", function () {
  // Clear current thumbnails
  const thumbnailContainer = document.getElementById("thumbnails");
  const currentThumbnails = document.querySelectorAll(".thumbnail");
  currentThumbnails.forEach((thumb) => thumb.remove());

  // Re-add default thumbnails
  defaultImages.forEach((img) => {
    const thumbnail = document.createElement("img");
    thumbnail.src = img.src;
    thumbnail.alt = img.alt;
    thumbnail.classList.add("thumbnail");
    thumbnailContainer.appendChild(thumbnail);
    attachThumbnailHandler(thumbnail);
  });

  // Reset featured image
  const mainDisplay = document.getElementById("main-display");
  mainDisplay.src =
    "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=800";
  mainDisplay.alt = "Mountain Landscape";
  mainDisplay.style.border = "";
  mainDisplay.style.boxShadow = "";

  // Reset caption
  const caption = document.getElementById("image-caption");
  caption.textContent = "Beautiful mountain landscape at sunset";
  caption.style.fontSize = "16px";
  caption.style.fontWeight = "normal";
  caption.classList.remove("hidden");

  // Reset title style (optional - remove custom border)
  const titleElement = document.getElementById("gallery-title");

  // Restore image count
  imageCount = 3;
  updateImageCounter();

  // Restore info section if removed
  if (!document.getElementById("info-section")) {
    const infoSection = document.createElement("div");
    infoSection.id = "info-section";
    infoSection.innerHTML =
      '<h3>Gallery Information</h3><ul id="info-list"><li>Created: 2024</li><li>Total Images: 3</li><li>Category: Nature</li></ul>';
    document.querySelector(".gallery-container").appendChild(infoSection);
  }

  console.log("Gallery reset to original state");
});

// Bonus 3: Thumbnail Click Handler with Dynamic Support
// This is already implemented above with attachThumbnailHandler()
// which is called when new thumbnails are added
