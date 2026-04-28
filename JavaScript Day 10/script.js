// ========== PART 1: SELECTING ELEMENTS BY ID ==========

// Q1. Select and Log the Main Heading
const mainHeading = document.getElementById("mainHeading");
console.log(mainHeading);

// Q2. Select and Log the Intro Paragraph
const introPara = document.getElementById("intro");
console.log(introPara);

// Q3. Select the Skills List
const skills = document.getElementById("skillsList");
console.log(skills);

// Q4. Select the Gallery Div
const gallery = document.getElementById("gallery");
console.log(gallery);

// Q5. Select the Footer
const footer = document.getElementById("pageFooter");
console.log(footer);

// ========== PART 2: SELECTING ELEMENTS BY CLASS NAME ==========

// Q1. Select All Description Paragraphs
const descriptionItems = document.getElementsByClassName("description");
console.log(descriptionItems);
console.log(descriptionItems.length);

// Q2. Select All Skill List Items
const skillItems = document.getElementsByClassName("skill");
console.log(`Number of skills: ${skillItems.length}`);

// Q3. Select All Project Images
const projectImages = document.getElementsByClassName("project");
console.log(projectImages);

// Q4. Access Individual Elements
const descriptions = document.getElementsByClassName("description");
console.log(descriptions[0]);
console.log(descriptions[1]);

// Q5. Loop Through Skills
const skillList = document.getElementsByClassName("skill");
for (let i = 0; i < skillList.length; i++) {
  console.log(skillList[i]);
}

// ========== PART 3: SELECTING ELEMENTS BY TAG NAME ==========

// Q1. Select All Paragraphs
const allParagraphs = document.getElementsByTagName("p");
console.log(`Total paragraphs: ${allParagraphs.length}`);

// Q2. Select All Headings
const allHeadings = document.getElementsByTagName("h2");
console.log(allHeadings);

// Q3. Select All Links
const allLinks = document.getElementsByTagName("a");
console.log(`Total links: ${allLinks.length}`);

// Q4. Select All Images
const allImages = document.getElementsByTagName("img");
console.log(allImages);

// Q5. Access First Paragraph
const paragraphs = document.getElementsByTagName("p");
console.log(paragraphs[0]);

// ========== PART 4: USING querySelector ==========

// Q1. Select Main Heading with querySelector
const heading = document.querySelector("#mainHeading");
console.log(heading);

// Q2. Select First Description Paragraph
const firstDescription = document.querySelector(".description");
console.log(firstDescription);

// Q3. Select First Skill
const firstSkill = document.querySelector("li.skill");
console.log(firstSkill);

// Q4. Select First Link in Footer
const firstLink = document.querySelector("footer a");
console.log(firstLink);

// Q5. Select Gallery Div
const galleryDiv = document.querySelector("#gallery");
console.log(galleryDiv);

// ========== PART 5: USING querySelectorAll ==========

// Q1. Select All Description Paragraphs
const allDescriptions = document.querySelectorAll(".description");
console.log(allDescriptions);
console.log(allDescriptions.length);

// Q2. Select All Skills
const allSkills = document.querySelectorAll("li.skill");
console.log(allSkills);

// Q3. Select All Contact Links
const contactLinks = document.querySelectorAll(".contact-link");
console.log(contactLinks);

// Q4. Select All Images in Gallery
const galleryImages = document.querySelectorAll("#gallery img");
console.log(galleryImages);

// Q5. Select All Containers
const containers = document.querySelectorAll(".container");
console.log(`Total containers: ${containers.length}`);

// ========== PART 6: WORKING WITH innerText ==========

// Q1. Get and Log Text
const heading1 = document.querySelector("#mainHeading");
console.log(heading1.innerText);

// Q2. Change Heading Text
const heading2 = document.querySelector("#mainHeading");
heading2.innerText = "JavaScript DOM Assignment";

// Q3. Get Intro Paragraph Text
const introPara1 = document.querySelector("#intro");
console.log(introPara1.innerText);

// Q4. Change First Description
const firstDesc = document.querySelector(".description");
firstDesc.innerText = "I love learning JavaScript!";

// Q5. Get Skills Text
const firstSkillItem = document.querySelector(".skill");
console.log(firstSkillItem.innerText);

// ========== PART 7: WORKING WITH textContent ==========

// Q1. Get Text Content of Intro
const introPara2 = document.querySelector("#intro");
console.log(introPara2.textContent);

// Q2. Change Footer Text
const footerElement = document.querySelector("#pageFooter");
footerElement.textContent = "Copyright 2024";

// Q3. Get All Text from Container
const firstContainer = document.querySelector(".container");
console.log(firstContainer.textContent);

// Q4. Set Text Content of Heading
const h2Element = document.querySelector("h2");
h2Element.textContent = "Updated Section";

// Q5. Compare Properties
const introPara3 = document.querySelector("#intro");
console.log("innerText:", introPara3.innerText);
console.log("textContent:", introPara3.textContent);

// ========== PART 8: WORKING WITH innerHTML ==========

// Q1. Get HTML Structure
const introPara4 = document.querySelector("#intro");
console.log(introPara4.innerHTML);

// Q2. Add HTML to Heading
const mainHeading1 = document.querySelector("#mainHeading");
mainHeading1.innerHTML = "<u>JavaScript DOM</u>";

// Q3. Change Paragraph with HTML
const firstDesc2 = document.querySelector(".description");
firstDesc2.innerHTML = "I am learning <strong>DOM manipulation</strong>!";

// Q4. Add Link to Footer
const footer1 = document.querySelector("#pageFooter");
footer1.innerHTML = '<p>Visit <a href="#">my website</a></p>';

// Q5. Get Skills List HTML
const skillsListUL = document.querySelector("#skillsList");
console.log(skillsListUL.innerHTML);

// ========== PART 9: COMBINED PRACTICE ==========

// Q1. Select and Modify
const heading3 = document.querySelector("#mainHeading");
heading3.innerText = "DOM Mastery Assignment";

// Q2. Count and Display
const allParagraphs2 = document.querySelectorAll("p");
console.log(`Total paragraphs: ${allParagraphs2.length}`);

// Q3. Change Multiple Elements
const skillItems2 = document.querySelectorAll(".skill");
skillItems2.forEach((skill) => {
  skill.innerText = skill.innerText + " (Learning)";
});

// Q4. Get HTML Content
const gallery1 = document.getElementById("gallery");
console.log(gallery1.innerHTML);

// Q5. Complex Selection
const footerLink = document.querySelector("footer a");
footerLink.innerText = "contact@myemail.com";

// ========== PART 10: CHALLENGE PROBLEMS ==========

// Q1. Update All Descriptions
const allDescs = document.querySelectorAll(".description");
allDescs.forEach((desc) => {
  desc.innerText = desc.innerText + " - Updated!";
});

// Q2. Create a Skills Counter
const skillsCount = document.getElementsByClassName("skill").length;
console.log(`I have ${skillsCount} skills!`);

// Q3. Modify Footer Links
const contactLinksAll = document.querySelectorAll(".contact-link");
if (contactLinksAll.length >= 2) {
  contactLinksAll[0].innerText = "Email Me";
  contactLinksAll[1].innerText = "Call Me";
}

// Q4. HTML Structure Exploration
const containerDiv = document.querySelector(".container");
console.log("innerText:", containerDiv.innerText);
console.log("textContent:", containerDiv.textContent);
console.log("innerHTML:", containerDiv.innerHTML);

// Q5. Selective Update
const allDescriptions2 = document.querySelectorAll(".description");
if (allDescriptions2.length >= 2) {
  allDescriptions2[1].innerText = "DOM manipulation is fun!";
}

// ========== BONUS CHALLENGES ==========

// Bonus 1: Element Counter
const totalHeadings = document.querySelectorAll("h1, h2").length;
const totalParagraphs = document.querySelectorAll("p").length;
const totalLinks = document.querySelectorAll("a").length;
const totalImages = document.querySelectorAll("img").length;

console.log(`=== ELEMENT COUNTER ===`);
console.log(`Total Headings: ${totalHeadings}`);
console.log(`Total Paragraphs: ${totalParagraphs}`);
console.log(`Total Links: ${totalLinks}`);
console.log(`Total Images: ${totalImages}`);

// Bonus 2: Text Replacer
const introReplacer = document.querySelector("#intro");
let modifiedHTML = introReplacer.innerHTML.replace("Student", "Shahzoor");
introReplacer.innerHTML = modifiedHTML;

// Bonus 3: Batch Update
const skillsForUpdate = document.querySelectorAll(".skill");
skillsForUpdate.forEach((skill) => {
  skill.innerText = skill.innerText.toUpperCase();
});

// Bonus 4: Nested Selection
const firstListItem = document.querySelector("#skillsList li");
firstListItem.innerText = "HTML & CSS";

// Bonus 5: Dynamic Content
const galleryDiv1 = document.querySelector("#gallery");
const currentHTML = galleryDiv1.innerHTML;
galleryDiv1.innerHTML = currentHTML + "<p>Total Projects: 3</p>";
