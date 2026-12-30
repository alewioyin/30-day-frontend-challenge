const heading = document.querySelector("h1");
const description = document.querySelector(".decription");
const button = document.querySelector("#button");
const image = document.querySelector("#image");
const list = document.querySelector(".myList");
const body = document.querySelector("body");


heading.textContent = "Hello JavaScript";
description.textContent = "This is a description updated by JavaScript";
heading.style.color = "teal";
heading.classList.toggle("highlight");
heading.classList.add("highlight");
description.classList.remove("highlight");

image.src = "images/nature.jpg";
image.alt  = "A beautiful garden";
image.style.width = "200px"
body.style.backgroundColor = "lightgray";

button.classList.add("btn");

/* Create element */
const hobby1  = document.createElement("li");
hobby1.textContent = "Reading";

const hobby2 = document.createElement("li");
hobby2.textContent = "Coding";

const hobby3 = document.createElement("li");
hobby3.textContent =  "Swiimming";

list.append(hobby1, hobby2, hobby3)



