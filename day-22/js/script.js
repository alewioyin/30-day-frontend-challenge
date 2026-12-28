/* ARRAY (An array is a special variable that allows you to store multiple values in one place.) */
const hobbies = ["Reading", "Coding", "Swimming", "Watching movies", "Singing"];

console.log(hobbies[0]); //get the first iteminthe arrray
console.log(hobbies.length); // check the number inside the array

hobbies.push("Dancing"); // To add an item to the end of the array
console.log(hobbies);

hobbies.pop(); // TTo remove the last item of the array
console.log(hobbies);

hobbies[4] = "Baking"; // To change an item by it's index
console.log(hobbies);

/* LOOPS (A loop allows you to execute a block of code repeatedly without writing the same code multiple times.) */
    //For loop
for(let i = 1; i <= 10; i++) {
    console.log(i);
};

//Multiplication table of 7
const number = 7;

for(let i = 1; i <= 12; i++) {
    const multiply = number * i;
    console.log(`${number} x ${i} = ${multiply}`);
};


    //For...of loop
for (const hobby of hobbies) {
    console.log("I enjoy" + " " + hobby);
};

    //while loop
let countdown = 5;
while(countdown >= 1) {
    console.log(countdown);
    countdown--;
}
console.log("Go!");


/* Adding number to array */
const numbers = [3, 12, 7, 16, 21];
let total = 0;
for(const number of numbers) {
    total += number
    /* console.log(total += number) */
};
console.log(total);