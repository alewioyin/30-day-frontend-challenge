//FUNCTIONS
    /* A function is a reusable block of code designed to perform a particular task. */
        /* Default Parameter */
    function greetMe(name = "Rhoda") {
        return "My name is " + name + "!";
    };
    console.log(greetMe());

        /* Parameter with argument */
    function greetFriend(name) {
        return `My friend name is ${name}!`;
    }
    console.log(greetFriend("John"));

    /* Return Value */
    function add(a, b ) {
        return a + b;
    }
    const result = add(5, 10);
    console.log(`The sum is ${result}.`);

    /* Discount Calculator  */
    function calculateDiscount(price,discount) {
        return price - (price * discount) / 100;
    }
    const discountedPrice = calculateDiscount(2000, 20);
    console.log(`The discounted price is ${discountedPrice}.`);

    /* True or false function */
    const age = 20;
    function isAdult(age) {
        if (age >= 18) {
            return true;
        } else {
            return false;
        }
    }
    console.log(`Is the person an adult? ${isAdult(age)}`);

    const isAdults = (age) => age >= 18;
    console.log(`In arrrow function:  Is the person an adult? ${isAdults(age)}`);

    /* Local  scope */
    function localScope() {
        const meessage = "Hello, Nice to meet you!";
    }

    localScope();
    console.log(message);