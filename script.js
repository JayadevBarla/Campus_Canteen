
// MODULE 1: VARIABLES AND SCOPE

// Global scope
const canteenName = "RGUKT Campus Canteen";
const gstRate = 0.05;
const discountRate = 0.10;

var applicationStatus = "Ready";
let cartItems = [];

// Demonstrating variables and scope
function exploreVariableScope() {

    console.log("----- VARIABLES AND SCOPE -----");

    // 1. var, let and const
    var foodCategory = "Main Course";

    let selectedFood = "Veg Fried Rice";

    const samplePrice = 80;

    console.log("var example:", foodCategory);
    console.log("let example:", selectedFood);
    console.log("const example:", samplePrice);


    // 2. Global Scope
    function displayCanteen() {

        console.log("Global scope:", canteenName);

    }


    // 3. Function Scope
    function calculateSampleBill() {

        let temporaryTotal = 500;

        console.log("Function scope:", temporaryTotal);

    }


    // 4. Block Scope
    if (true) {

        let discount = 50;

        const sampleGST = 5;

        console.log("Block scope:", discount, sampleGST);

    }


    // 5. Lexical Scope
    function cartScopeDemo() {

        let total = 500;

        function displayTotal() {

            console.log(
                "Lexical scope: inner function can access total =",
                total
            );

        }

        displayTotal();

    }


    // Calling functions
    displayCanteen();

    calculateSampleBill();

    cartScopeDemo();

    console.log("Application status:", applicationStatus);

    console.log("Current cart item count:", cartItems.length);

}



// MODULE 2: JAVASCRIPT FUNCTIONS
// Campus Canteen Ordering System



// 1. FUNCTION DECLARATION
// Calculates the total price of food items.

function calculateTotalPrice(price, quantity) {
    return price * quantity;
}


// 2. FUNCTION EXPRESSION
// Calculates 5% GST.

const calculateGST = function(amount) {
    return amount * 0.05;
};


// 3. ARROW FUNCTION
// Calculates 10% discount.

const calculateDiscount = (amount) => {
    return amount * 0.10;
};


// 4. ANONYMOUS FUNCTION
// Executes when the demo button is clicked.

function createAnonymousFunctionDemo() {

    // Create a button using JavaScript.
    const button = document.createElement("button");

    button.textContent = "Click to Test Anonymous Function";
    button.id = "anonymousDemoButton";

    // Prevent creating duplicate buttons.
    const oldButton = document.getElementById("anonymousDemoButton");

    if (oldButton) {
        oldButton.remove();
    }

    // Anonymous function used as an event callback.
    button.addEventListener("click", function() {
        console.log("Anonymous Function Executed!");
        alert("The anonymous function was executed!");
    });

    // Add the button to the web page.
    document.body.appendChild(button);

    console.log("Anonymous function demo button created.");
}


// 5. IIFE (Immediately Invoked Function Expression)
// Executes automatically when this script loads.

(function() {
    console.log("Canteen Application Initialized!");
})();


// 6. FUNCTION WITH PARAMETERS
// Accepts a food item and quantity.

function addToCart(item, quantity) {
    console.log("Food Item: " + item);
    console.log("Quantity: " + quantity);
}


// 7. FUNCTION WITHOUT PARAMETERS
// Displays a welcome message.

function welcome() {
    console.log("Welcome to RGUKT Campus Canteen!");
}


// 8. FUNCTION WITH RETURN VALUE
// Calculates the bill and returns the result.

function calculateBill(price, quantity) {
    return price * quantity;
}


// 9. FUNCTION WITHOUT RETURN VALUE
// Displays an order confirmation message.

function showMessage() {
    console.log("Order placed successfully!");
}



// MODULE 3: JAVASCRIPT EVENTS

// 1. MOUSE EVENTS

const mouseButton = document.getElementById("mouseButton");
const mouseResult = document.getElementById("mouseResult");

mouseButton.addEventListener("click", function () {
    mouseResult.textContent = "Mouse clicked!";
});

mouseButton.addEventListener("mouseover", function () {
    mouseResult.textContent = "Mouse is over the button!";
});

mouseButton.addEventListener("mouseout", function () {
    mouseResult.textContent = "Mouse moved away!";
});



