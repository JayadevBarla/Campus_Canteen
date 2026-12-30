
"use strict";

// ==========================================
// CAMPUS BITES - FOOD ORDERING APPLICATION
// ==========================================


// MODULE 1: VARIABLES AND SCOPE

const canteenName = "CampusBites";
const gstRate = 0.05;
const discountRate = 0.10;

let cartItems = [];

var applicationStatus = "Ready";


// Function scope and block scope demonstration
function checkScope() {
    var message = "Welcome to CampusBites";

    if (true) {
        let category = "Food";
        const discount = 10;

        console.log(category, discount);
    }

    console.log(message);
}


// MODULE 2: FUNCTIONS

// Function declaration
function calculateTotal(price, quantity) {
    return price * quantity;
}

// Function expression
const calculateGST = function(amount) {
    return amount * gstRate;
};

// Arrow function
const calculateDiscount = (amount) => {
    return amount * discountRate;
};

// Anonymous callback and event handling
// are demonstrated in the application below.

// IIFE: runs immediately
(function() {
    console.log(canteenName + " application initialized!");
})();


// MODULE 3: FOOD MENU AND EVENTS

const foodMenu = [
    {
        id: 1,
        name: "Veg Fried Rice",
        category: "Rice",
        price: 80,
        emoji: "🍚"
    },
    {
        id: 2,
        name: "Chicken Biryani",
        category: "Biryani",
        price: 150,
        emoji: "🍗"
    },
    {
        id: 3,
        name: "Masala Dosa",
        category: "South Indian",
        price: 60,
        emoji: "🥞"
    },
    {
        id: 4,
        name: "Sandwich",
        category: "Snacks",
        price: 50,
        emoji: "🥪"
    },
    {
        id: 5,
        name: "Fresh Juice",
        category: "Drinks",
        price: 40,
        emoji: "🥤"
    }
];

let selectedCategory = "All";


// Display food items

function displayFoodMenu() {

    const foodMenuContainer =
        document.getElementById("foodMenu");

    const searchValue =
        document.getElementById("foodSearch").value
            .toLowerCase();

    const filteredFood = foodMenu.filter(function(food) {

        const matchesCategory =
            selectedCategory === "All" ||
            food.category === selectedCategory;

        const matchesSearch =
            food.name.toLowerCase().includes(searchValue);

        return matchesCategory && matchesSearch;
    });

    foodMenuContainer.innerHTML = "";

    document.getElementById("noResults").style.display =
        filteredFood.length === 0 ? "block" : "none";

    filteredFood.forEach(function(food) {

        const foodCard = document.createElement("div");

        foodCard.className = "food-card";

        foodCard.innerHTML = `
            <div class="food-image">
                ${food.emoji}
            </div>

            <div class="food-details">

                <h3>${food.name}</h3>

                <p class="food-category">
                    ${food.category}
                </p>

                <div class="food-bottom">

                    <span class="food-price">
                        ₹${food.price}
                    </span>

                    <button
                        class="add-button"
                        data-food-id="${food.id}">
                        ADD +
                    </button>

                </div>

            </div>
        `;

        foodMenuContainer.appendChild(foodCard);
    });
}


// Add food to cart

function addToCart(foodId) {

    const food = foodMenu.find(function(item) {
        return item.id === foodId;
    });

    if (!food) return;

    const existingItem = cartItems.find(function(item) {
        return item.id === foodId;
    });

    if (existingItem) {

        existingItem.quantity++;

    } else {

        cartItems.push({
            ...food,
            quantity: 1
        });

    }

    updateCart();

    // Custom event trigger
    document.dispatchEvent(
        new CustomEvent("itemAdded", {
            detail: {
                foodName: food.name
            }
        })
    );
}


// Increase quantity

function increaseQuantity(foodId) {

    const item = cartItems.find(function(food) {
        return food.id === foodId;
    });

    if (item) {
        item.quantity++;
    }

    updateCart();
}


// Decrease quantity

function decreaseQuantity(foodId) {

    const item = cartItems.find(function(food) {
        return food.id === foodId;
    });

    if (!item) return;

    item.quantity--;

    if (item.quantity <= 0) {
        removeItem(foodId);
        return;
    }

    updateCart();
}


// Remove item

function removeItem(foodId) {

    cartItems = cartItems.filter(function(item) {
        return item.id !== foodId;
    });

    updateCart();
}


// Calculate subtotal

function calculateSubtotal() {

    let subtotal = 0;

    cartItems.forEach(function(item) {

        subtotal += calculateTotal(
            item.price,
            item.quantity
        );

    });

    return subtotal;
}


// Update shopping cart

function updateCart() {

    const cartContainer =
        document.getElementById("cartItems");

    const cartCount =
        document.getElementById("cartCount");

    cartContainer.innerHTML = "";

    if (cartItems.length === 0) {

        cartContainer.innerHTML = `
            <p class="empty-cart">
                Your cart is empty. Add something delicious!
            </p>
        `;

    } else {

        cartItems.forEach(function(item) {

            const cartRow = document.createElement("div");

            cartRow.className = "cart-item";

            cartRow.innerHTML = `

                <div>
                    <h4>${item.emoji} ${item.name}</h4>

                    <p>₹${item.price} each</p>

                    <button
                        class="remove-button"
                        data-action="remove"
                        data-id="${item.id}">
                        Remove
                    </button>
                </div>

                <div class="quantity-controls">

                    <button
                        data-action="decrease"
                        data-id="${item.id}">
                        -
                    </button>

                    <span>${item.quantity}</span>

                    <button
                        data-action="increase"
                        data-id="${item.id}">
                        +
                    </button>

                </div>

                <strong>
                    ₹${item.price * item.quantity}
                </strong>
            `;

            cartContainer.appendChild(cartRow);

        });

    }

    const totalQuantity = cartItems.reduce(
        (total, item) => total + item.quantity,
        0
    );

    cartCount.textContent = totalQuantity;

    calculateFinalBill();
}


// Calculate final bill

function calculateFinalBill() {

    const subtotal = calculateSubtotal();

    const discount = calculateDiscount(subtotal);

    const discountedAmount = subtotal - discount;

    const gst = calculateGST(discountedAmount);

    const finalAmount = discountedAmount + gst;

    document.getElementById("subtotal").textContent =
        "₹" + subtotal.toFixed(2);

    document.getElementById("discount").textContent =
        "₹" + discount.toFixed(2);

    document.getElementById("gst").textContent =
        "₹" + gst.toFixed(2);

    document.getElementById("finalAmount").textContent =
        "₹" + finalAmount.toFixed(2);

    return finalAmount;
}


// ==========================================
// MODULE 4: EVENT HANDLING AND TRIGGERS
// ==========================================


// Food menu click event using event delegation

function setupFoodEvents() {

    const foodMenuContainer =
        document.getElementById("foodMenu");

    foodMenuContainer.addEventListener("click", function(event) {

        const button = event.target.closest(".add-button");

        if (!button) return;

        const foodId = Number(button.dataset.foodId);

        addToCart(foodId);

    });

}


// Cart button events

function setupCartEvents() {

    const cartContainer =
        document.getElementById("cartItems");

    cartContainer.addEventListener("click", function(event) {

        const button = event.target.closest("button");

        if (!button) return;

        const foodId = Number(button.dataset.id);

        const action = button.dataset.action;

        if (action === "increase") {
            increaseQuantity(foodId);
        }

        else if (action === "decrease") {
            decreaseQuantity(foodId);
        }

        else if (action === "remove") {
            removeItem(foodId);
        }

    });

}


// Category events

function setupCategoryEvents() {

    const categoryButtons =
        document.querySelectorAll(".category");

    categoryButtons.forEach(function(button) {

        button.addEventListener("click", function() {

            categoryButtons.forEach(function(btn) {
                btn.classList.remove("active");
            });

            button.classList.add("active");

            selectedCategory = button.dataset.category;

            displayFoodMenu();

        });

    });

}


// Search event

function setupSearchEvent() {

    const searchInput =
        document.getElementById("foodSearch");

    searchInput.addEventListener("input", function() {

        displayFoodMenu();

    });

}


// Programmatic event trigger using click()

function triggerFirstFoodButton() {

    const firstButton =
        document.querySelector(".add-button");

    if (firstButton) {
        firstButton.click();
    }

}


// Custom event listener

document.addEventListener("itemAdded", function(event) {

    console.log(
        event.detail.foodName + " added to cart!"
    );

});


// Window and document events

window.addEventListener("resize", function() {

    console.log(
        "Window resized: " + window.innerWidth
    );

});

document.addEventListener("visibilitychange", function() {

    console.log(
        "Page visibility: " + document.visibilityState
    );

});


// MODULE 5: POPUP BOXES AND CHECKOUT

function placeOrder() {

    if (cartItems.length === 0) {

        alert("Please add food items to your cart first!");

        return;
    }

    const customerName = prompt(
        "Please enter your name:"
    );

    if (customerName === null) {
        return;
    }

    if (customerName.trim() === "") {

        alert("Please enter a valid name.");

        return;
    }

    const finalAmount = calculateFinalBill();

    const confirmation = confirm(
        "Hello " + customerName +
        "! Your total bill is ₹" +
        finalAmount.toFixed(2) +
        ". Confirm your order?"
    );

    if (confirmation) {

        alert(
            "Thank you, " + customerName +
            "! Your order has been placed successfully."
        );

        // Custom order event
        document.dispatchEvent(
            new CustomEvent("orderPlaced", {
                detail: {
                    customer: customerName,
                    amount: finalAmount
                }
            })
        );

        cartItems = [];

        updateCart();

    } else {

        alert("Your order was not placed.");

    }

}


// Listen for order confirmation event

document.addEventListener("orderPlaced", function(event) {

    console.log("Order placed:", event.detail);

});


// ==========================================
// APPLICATION INITIALIZATION
// ==========================================

document.addEventListener("DOMContentLoaded", function() {

    displayFoodMenu();

    updateCart();

    setupFoodEvents();

    setupCartEvents();

    setupCategoryEvents();

    setupSearchEvent();

    document.getElementById("checkoutButton")
        .addEventListener("click", placeOrder);

    console.log("CampusBites is ready!");

});
