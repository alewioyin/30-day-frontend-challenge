const display = document.getElementById("number");
const addButton = document.querySelector("#addButton");
const subtractButton = document.getElementById("subtractButton");
const resetButton = document.querySelector("#resetButton");

let count = 0;

// Function to add
function addOne() {
    count++;
    display.textContent = count;
}
addButton.addEventListener("click", addOne);

// Function to subtract
const subtractOne = () => {
        count--
        display.textContent = count;
}
subtractButton.addEventListener("click", subtractOne);

//Function to reset
function resetCount() {
    count = 0;
    display.textContent = count;
}
resetButton.addEventListener("click", resetCount);



/* Form Handling */
const nameInput = document.getElementById("name");
const greeting = document.querySelector(".greeting");

nameInput.addEventListener("input", () => {
    greeting.textContent = `Hello, ${nameInput.value.trim()}`;
});

///Sign up
const registerForm = document.getElementById("registerForm");
const fullName = document.querySelector("#fullName");
const email = document.getElementById("email");
const message = document.querySelector(".message");

message.classList.add("show");

registerForm.addEventListener("submit", (e) => {
    e.preventDefault();

    message.classList.remove("show");
    const nameInput = fullName.value.trim();
    const emailInput = email.value.trim();

    if(nameInput === "" || emailInput === "" || !emailInput.includes("@")) {
        message.textContent = "Please enter your name and a valid email";
        message.classList.add("error");
        message.classList.remove("success");
    } else {
        message.textContent = `Thanks, ${nameInput}! You are signed up`;
        message.classList.add("success");
        registerForm.reset(); 
        message.classList.remove("error");
    } 
});