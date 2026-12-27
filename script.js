
/* =====================================
   MODULE 1: VARIABLES AND SCOPE
===================================== */

var foodName = "Biryani";
let foodPrice = 150;
const gstRate = 5;

document.getElementById("scopeBtn").addEventListener("click", function () {

    // Global Scope
    let globalName = "Campus Canteen";

    // Function Scope
    function showFunctionScope() {
        var total = 500;
        console.log("Function Scope:", total);
    }

    // Block Scope
    if (true) {
        let discount = 50;
        const tax = 5;

        console.log("Block Scope:", discount, tax);
    }

    // Lexical Scope
    function outerFunction() {
        let message = "Welcome to Canteen";

        function innerFunction() {
            console.log("Lexical Scope:", message);
        }

        innerFunction();
    }

    showFunctionScope();
    outerFunction();

    document.getElementById("scopeOutput").innerHTML =
        "<b>Variable Scope Demonstration Completed!</b><br>" +
        "Global Variable: " + globalName + "<br>" +
        "var: " + foodName + "<br>" +
        "let: ₹" + foodPrice + "<br>" +
        "const GST: " + gstRate + "%";
});


/* =====================================
   MODULE 2: JAVASCRIPT FUNCTIONS
===================================== */

// 1. Function Declaration

function calculateTotal(price, quantity) {
    return price * quantity;
}

document.getElementById("declarationBtn").addEventListener("click", function () {

    let result = calculateTotal(100, 2);

    document.getElementById("functionOutput").innerHTML =
        "Function Declaration: Total = ₹" + result;

});


// 2. Function Expression

const calculateGST = function (amount) {
    return amount * 0.05;
};

document.getElementById("expressionBtn").addEventListener("click", function () {

    let result = calculateGST(500);

    document.getElementById("functionOutput").innerHTML =
        "Function Expression: GST = ₹" + result.toFixed(2);

});


// 3. Arrow Function

const calculateDiscount = (amount) => amount * 0.10;

document.getElementById("arrowBtn").addEventListener("click", function () {

    let result = calculateDiscount(500);

    document.getElementById("functionOutput").innerHTML =
        "Arrow Function: Discount = ₹" + result.toFixed(2);

});


// 4. Anonymous Function

document.getElementById("anonymousBtn").addEventListener("click", function () {

    document.getElementById("functionOutput").innerHTML =
        "Anonymous Function Executed Successfully!";

});


// 5. Immediately Invoked Function Expression (IIFE)

document.getElementById("iifeBtn").addEventListener("click", function () {

    (function () {

        document.getElementById("functionOutput").innerHTML =
            "IIFE Executed Successfully!";

    })();

});


// Functions with and without parameters

function welcome() {
    console.log("Welcome to Campus Canteen");
}

function greet(name) {
    console.log("Welcome " + name);
}


// Functions with and without return values

function showMessage() {
    console.log("Order Processing");
}

function addNumbers(a, b) {
    return a + b;
}

welcome();
greet("Student");
showMessage();

console.log("Addition:", addNumbers(10, 20));


/* =====================================
   MODULE 3: JAVASCRIPT EVENTS
===================================== */

// MOUSE EVENTS

const mouseBox = document.getElementById("mouseBox");
const mouseOutput = document.getElementById("mouseOutput");

mouseBox.addEventListener("click", function () {
    mouseOutput.textContent = "Mouse Click Event";
});

mouseBox.addEventListener("dblclick", function () {
    mouseOutput.textContent = "Double Click Event";
});

mouseBox.addEventListener("mouseover", function () {
    mouseBox.style.background = "#9bd5a9";
    mouseOutput.textContent = "Mouse Over Event";
});

mouseBox.addEventListener("mouseout", function () {
    mouseBox.style.background = "#d9eff8";
    mouseOutput.textContent = "Mouse Out Event";
});

mouseBox.addEventListener("mousedown", function () {
    console.log("Mouse Down Event");
});

mouseBox.addEventListener("mouseup", function () {
    console.log("Mouse Up Event");
});

mouseBox.addEventListener("mousemove", function (event) {
    console.log("Mouse Position:", event.offsetX, event.offsetY);
});


// KEYBOARD EVENTS

const keyboardInput = document.getElementById("keyboardInput");
const keyboardOutput = document.getElementById("keyboardOutput");

keyboardInput.addEventListener("keydown", function (event) {
    keyboardOutput.textContent = "Key Down: " + event.key;
});

keyboardInput.addEventListener("keyup", function (event) {
    keyboardOutput.textContent = "Key Up: " + event.key;
});


// INPUT EVENTS AND SEARCH

const searchInput = document.getElementById("searchInput");
const searchOutput = document.getElementById("searchOutput");

const foodList = [
    "Veg Fried Rice",
    "Chicken Biryani",
    "Masala Dosa",
    "Sandwich",
    "Fresh Juice"
];

function searchFood() {

    let value = searchInput.value.toLowerCase();

    let results = foodList.filter(function (food) {
        return food.toLowerCase().includes(value);
    });

    if (value === "") {
        searchOutput.textContent = "";
    }
    else if (results.length > 0) {
        searchOutput.innerHTML = results.join("<br>");
    }
    else {
        searchOutput.textContent = "Food Not Found";
    }
}

searchInput.addEventListener("input", searchFood);


// FORM EVENTS

const demoForm = document.getElementById("demoForm");
const demoName = document.getElementById("demoName");
const foodCategory = document.getElementById("foodCategory");
const formOutput = document.getElementById("formOutput");

demoName.addEventListener("focus", function () {
    formOutput.textContent = "Name field focused";
});

demoName.addEventListener("blur", function () {
    console.log("Name field lost focus");
});

foodCategory.addEventListener("change", function () {
    formOutput.textContent = "Selected: " + foodCategory.value;
});

demoForm.addEventListener("submit", function (event) {

    event.preventDefault();

    formOutput.textContent =
        "Welcome " + demoName.value +
        "! Category: " + foodCategory.value;
});


/* =====================================
   MODULE 4: JAVASCRIPT EVENT TRIGGERS
===================================== */

// DOM Event Property

document.getElementById("domEventBtn").onclick = function () {
    alert("DOM Event Executed!");
};


// addEventListener()

const listenerBtn = document.getElementById("listenerBtn");
const listenerOutput = document.getElementById("listenerOutput");

function addItemMessage() {
    listenerOutput.textContent = "Event Listener Executed Successfully!";
}

listenerBtn.addEventListener("click", addItemMessage);


// removeEventListener()

document.getElementById("removeListenerBtn").addEventListener("click", function () {

    listenerBtn.removeEventListener("click", addItemMessage);

    listenerOutput.textContent = "Event Listener Removed!";
});


// Programmatic click() event

document.getElementById("actualAddBtn").addEventListener("click", function () {

    addFoodToCart("Masala Dosa", 60);

    document.getElementById("triggerOutput").textContent =
        "Sample Item Added to Cart!";
});

document.getElementById("autoAddBtn").addEventListener("click", function () {

    document.getElementById("actualAddBtn").click();

});


// dispatchEvent()

document.getElementById("dispatchBtn").addEventListener("click", function () {

    let event = new Event("cartUpdated");

    document.getElementById("cart").dispatchEvent(event);

});

document.getElementById("cart").addEventListener("cartUpdated", function () {

    document.getElementById("triggerOutput").textContent =
        "Custom Cart Update Event Triggered!";

});


// Custom Event

document.getElementById("customEventBtn").addEventListener("click", function () {

    let event = new CustomEvent("orderPlaced", {
        detail: {
            orderId: 101,
            status: "Success"
        }
    });

    document.dispatchEvent(event);

    document.getElementById("triggerOutput").textContent =
        "Custom Event Generated Successfully!";

});

document.addEventListener("orderPlaced", function (event) {
    console.log("Custom Event:", event.detail);
});


/* =====================================
   MODULE 5: JAVASCRIPT POPUP BOXES
===================================== */

// ALERT BOX

document.getElementById("alertBtn").addEventListener("click", function () {

    alert("Welcome to Campus Canteen!");

});


// CONFIRM BOX

document.getElementById("confirmBtn").addEventListener("click", function () {

    let result = confirm("Do you want to confirm your order?");

    if (result) {
        document.getElementById("confirmOutput").textContent =
            "Order Confirmed!";
    }
    else {
        document.getElementById("confirmOutput").textContent =
            "Order Cancelled!";
    }

});


// PROMPT BOX

document.getElementById("promptBtn").addEventListener("click", function () {

    let name = prompt("Enter your name:");

    if (name !== null && name.trim() !== "") {

        document.getElementById("customerOutput").textContent =
            "Welcome " + name.trim() + "!";

    }
    else {
        document.getElementById("customerOutput").textContent =
            "Name not entered.";
    }

});


/* =====================================
   MODULE 6: FOOD MENU AND SHOPPING CART
===================================== */

const GST_RATE = 0.05;
const DISCOUNT_RATE = 0.10;

let cartData = [];


// ADD FOOD TO CART

function addFoodToCart(name, price) {

    let existingItem = cartData.find(function (item) {
        return item.name === name;
    });

    if (existingItem) {
        existingItem.quantity++;
    }
    else {
        cartData.push({
            name: name,
            price: price,
            quantity: 1
        });
    }

    updateCart();
}


// ADD BUTTON EVENTS

document.querySelectorAll(".add-cart-btn").forEach(function (button) {

    button.addEventListener("click", function () {

        let name = button.dataset.name;
        let price = Number(button.dataset.price);

        addFoodToCart(name, price);

    });

});


// CHANGE QUANTITY

function changeQuantity(name, change) {

    let item = cartData.find(function (food) {
        return food.name === name;
    });

    if (!item) return;

    item.quantity += change;

    if (item.quantity <= 0) {
        removeItem(name);
    }
    else {
        updateCart();
    }
}


// REMOVE ITEM

function removeItem(name) {

    cartData = cartData.filter(function (item) {
        return item.name !== name;
    });

    updateCart();
}


// CALCULATE SUBTOTAL

function calculateSubtotal() {

    let subtotal = 0;

    cartData.forEach(function (item) {
        subtotal += item.price * item.quantity;
    });

    return subtotal;
}


// CALCULATE GST

function calculateGST(amount) {
    return amount * GST_RATE;
}


// CALCULATE DISCOUNT

const calculateCartDiscount = (amount) => {
    return amount * DISCOUNT_RATE;
};


// UPDATE CART

function updateCart() {

    let cartItems = document.getElementById("cartItems");

    let html = "";

    if (cartData.length === 0) {

        html = "Your cart is empty.";

    }
    else {

        cartData.forEach(function (item) {

            html += `
                <div class="cart-item">

                    <div class="cart-item-info">
                        <b>${item.name}</b><br>
                        ₹${item.price} × ${item.quantity}
                        = ₹${item.price * item.quantity}
                    </div>

                    <div class="quantity-controls">

                        <button class="decrease-btn"
                            data-name="${item.name}">-</button>

                        <span>${item.quantity}</span>

                        <button class="increase-btn"
                            data-name="${item.name}">+</button>

                        <button class="remove-btn"
                            data-name="${item.name}">Remove</button>

                    </div>

                </div>
            `;

        });

    }

    cartItems.innerHTML = html;


    // INCREASE QUANTITY

    document.querySelectorAll(".increase-btn").forEach(function (button) {

        button.addEventListener("click", function () {
            changeQuantity(button.dataset.name, 1);
        });

    });


    // DECREASE QUANTITY

    document.querySelectorAll(".decrease-btn").forEach(function (button) {

        button.addEventListener("click", function () {
            changeQuantity(button.dataset.name, -1);
        });

    });


    // REMOVE BUTTON

    document.querySelectorAll(".remove-btn").forEach(function (button) {

        button.addEventListener("click", function () {
            removeItem(button.dataset.name);
        });

    });


    // BILL CALCULATION

    let subtotal = calculateSubtotal();

    let gst = calculateGST(subtotal);

    let discount = calculateCartDiscount(subtotal);

    let finalTotal = subtotal + gst - discount;


    document.getElementById("subtotal").textContent =
        "₹" + subtotal.toFixed(2);

    document.getElementById("gst").textContent =
        "₹" + gst.toFixed(2);

    document.getElementById("discount").textContent =
        "₹" + discount.toFixed(2);

    document.getElementById("finalTotal").textContent =
        "₹" + finalTotal.toFixed(2);

}


// PLACE ORDER

document.getElementById("placeOrderBtn").addEventListener("click", function () {

    if (cartData.length === 0) {
        alert("Your cart is empty!");
        return;
    }

    let confirmOrder = confirm("Do you want to place your order?");

    if (!confirmOrder) {
        return;
    }

    let customerName = prompt("Enter your name:");

    if (customerName === null || customerName.trim() === "") {
        alert("Please enter your name.");
        return;
    }

    let subtotal = calculateSubtotal();

    let gst = calculateGST(subtotal);

    let discount = calculateCartDiscount(subtotal);

    let finalTotal = subtotal + gst - discount;

    let totalItems = cartData.reduce(function (total, item) {
        return total + item.quantity;
    }, 0);

    document.getElementById("orderOutput").innerHTML =
        "<b>Order Placed Successfully!</b><br>" +
        "Customer: " + customerName.trim() + "<br>" +
        "Total Items: " + totalItems + "<br>" +
        "Final Amount: ₹" + finalTotal.toFixed(2);

    alert("Thank you " + customerName.trim() + "! Order placed successfully.");

    document.dispatchEvent(new CustomEvent("orderPlaced", {
        detail: {
            customer: customerName.trim(),
            total: finalTotal
        }
    }));

    cartData = [];

    updateCart();

});


/* =====================================
   INITIALIZE APPLICATION
===================================== */

(function () {

    console.log("Campus Canteen Started Successfully!");

    updateCart();

})();
