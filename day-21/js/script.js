/* Arithmetic operators */
let num = 40;
num += 5;

let count = 10;
count++;

console.log(num);
console.log(count);

/* COMPARISON OPERATORs */
    const number = 10;

    console.log(number > 5); /* greater than */
    console.log(number <  5); /* Less than */
    console.log(number  >= 13); /* Greater than or equals to */
    console.log(number <= 13); /* Less than or equals to */
    console.log(number === "10"); /* Strict equality */
    console.log(number !== "10"); /* Strict Inequality */


/* Conditional Statement */ 
const age = Number(prompt("Enter your age"));

if(Number.isNaN(age) || age < 0 || age === ""){
    console.log("Please enter a valid age");
} else if(age >= 18)  {
    console.log("You can vote");
} else {
    console.log("You are too young to vote");
};

    /* Grade Program */
const score = Number(prompt("Enter your score"));

if(Number.isNaN(score) || score === "" || score < 0 || score > 100) {
    console.log("Please enter a valid score");
} else if(score >= 70) {
    console.log("Grade A");
} else if(score >= 60) {
    console.log("Grade B");
} else if(score >= 50) {
    console.log("Grade C");
} else if(score >= 40) {
    console.log("Grade D")
} else {
    console.log("Grade F");
}; 

/* Logical Operators */ 
    /* Login check */
const username = prompt("Enter your username");
const password = prompt("Enter your password");

if(username === "Rhoda" && password === "123456") {
    console.log("Welcome Rhoda");
} else {
    console.log("Wrong username or password");
};

    /* Day  check */
const day = prompt("Enter a day of the week");

if(day === "Saturday" || day === "Sunday") {
    console.log("It's a weekend");
} else {
    console.log("It's not a weekend");
};

    /* True or false check */
const isLoggedIn = true;

if(!isLoggedIn) {
    console.log("You are not logged in");
} else {
    console.log("You are logged in");
};