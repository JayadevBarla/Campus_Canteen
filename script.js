
// MODULE 1: JAVASCRIPT VARIABLES AND SCOPE


// Global variables
const canteenName = "RGUKT Campus Canteen";
const gstRate = 0.05;
const discountRate = 0.10;

let cartItems = [];

var applicationStatus = "Ready";


// Function to demonstrate variables and scope
function exploreVariableScope() {

    console.log("===== MODULE 1: VARIABLES AND SCOPE =====");

    // var example
    var foodItem = "Chicken Biryani";

    // let example
    let quantity = 2;

    // const example
    const price = 150;

    console.log("Canteen Name:", canteenName);
    console.log("Food Item:", foodItem);
    console.log("Quantity:", quantity);
    console.log("Price:", price);
    console.log("GST Rate:", gstRate);
    console.log("Application Status:", applicationStatus);

    // Function scope
    function calculateTemporaryBill() {
        let total = price * quantity;
        console.log("Function Scope - Total:", total);
    }

    calculateTemporaryBill();

    // Block scope
    if (true) {
        let discount = 50;
        const tax = 5;

        console.log("Block Scope - Discount:", discount);
        console.log("Block Scope - Tax:", tax);
    }

    // Lexical scope
    function cartScope() {
        let total = 500;

        function displayTotal() {
            console.log("Lexical Scope - Cart Total:", total);
        }

        displayTotal();
    }

    cartScope();

    console.log("===== MODULE 1 COMPLETED =====");
}



// MODULE 2: JAVASCRIPT FUNCTIONS



// A. Function Declaration
function calculateTotal(price, quantity) {
    return price * quantity;
}


// B. Function Expression
const calculateGST = function(amount) {
    return amount * gstRate;
};


// C. Arrow Function
const calculateDiscount = (amount) => {
    return amount * discountRate;
};


// D. Anonymous Function
function setupAnonymousFunction() {

    const button = document.getElementById("anonymousDemoButton");

    button.addEventListener("click", function() {
        console.log("Anonymous Function Executed!");
        alert("Anonymous Function Executed!");
    });

    console.log("Anonymous function event listener attached.");
}


// E. IIFE
(function() {
    console.log("Canteen Application Initialized!");
})();


// Function with parameters
function addToCartDemo(item, quantity) {
    console.log("Food Item:", item);
    console.log("Quantity:", quantity);
}


// Function without parameters
function welcome() {
    console.log("Welcome to RGUKT Campus Canteen!");
}


// Function with return value
function calculateBill(price, quantity) {
    return price * quantity;
}


// Function without return value
function showMessage() {
    console.log("Order placed successfully!");
}


// Function to demonstrate Module 2
function exploreFunctions() {

    console.log("===== MODULE 2: FUNCTIONS =====");

    console.log("Function Declaration:", calculateTotal(100, 2));

    console.log("Function Expression - GST:", calculateGST(500));

    console.log("Arrow Function - Discount:", calculateDiscount(500));

    addToCartDemo("Chicken Biryani", 2);

    welcome();

    console.log("Function with Return:", calculateBill(100, 3));

    showMessage();

    console.log("===== MODULE 2 COMPLETED =====");
}


// MODULE 3: JAVASCRIPT EVENTS


// Mouse event demonstration
function setupMouseEvents() {

    const card = document.getElementById("mouseDemoCard");

    card.addEventListener("click", function() {
        console.log("Mouse Click Event Detected!");
    });

    card.addEventListener("dblclick", function() {
        alert("Food card double-clicked!");
    });

    card.addEventListener("mouseover", function() {
        card.style.backgroundColor = "#d1fae5";
        console.log("Mouse Over Event");
    });

    card.addEventListener("mouseout", function() {
        card.style.backgroundColor = "white";
        console.log("Mouse Out Event");
    });

    card.addEventListener("mousedown", function() {
        console.log("Mouse Down Event");
    });

    card.addEventListener("mouseup", function() {
        console.log("Mouse Up Event");
    });

    card.addEventListener("mousemove", function() {
        // Pointer movement is detected.
    });
}


// Keyboard events
function setupKeyboardEvents() {

    const input = document.getElementById("keyboardInput");

    input.addEventListener("keydown", function(event) {
        console.log("Key Pressed:", event.key);
    });

    input.addEventListener("keyup", function(event) {
        console.log("Key Released:", event.key);
    });
}


// Form events
function setupFormEvents() {

    const nameInput = document.getElementById("customerName");
    const form = document.getElementById("demoForm");

    nameInput.addEventListener("focus", function() {
        nameInput.style.backgroundColor = "#dbeafe";
        console.log("Input Focused");
    });

    nameInput.addEventListener("blur", function() {
        nameInput.style.backgroundColor = "white";
        console.log("Input Lost Focus");
    });

    nameInput.addEventListener("input", function() {
        console.log("Input Value:", nameInput.value);
    });

    form.addEventListener("submit", function(event) {
        event.preventDefault();

        console.log("Form Submitted");
        alert("Demo form submitted!");
    });
}


// Window and document events
document.addEventListener("DOMContentLoaded", function() {
    console.log("DOMContentLoaded Event: Page is ready.");
});

window.addEventListener("load", function() {
    console.log("Window Load Event: Resources loaded.");
});

window.addEventListener("resize", function() {
    console.log("Window resized.");
});

window.addEventListener("scroll", function() {
    // Scroll event detected.
});



// MODULE 4: EVENT HANDLING AND EVENT TRIGGERS


// A. Inline Event Handling
function inlineEventDemo() {
    console.log("Inline Event Handling Executed!");
    alert("Inline event handling works!");
}


// B. DOM Event Property
function setupDOMEvent() {

    const button = document.getElementById("domEventButton");

    button.onclick = function() {
        console.log("DOM Event Property Executed!");
        alert("DOM event property works!");
    };
}


// C. addEventListener()
function setupAddEventListener() {

    const button = document.getElementById("listenerButton");

    button.addEventListener("click", listenerFunction);

    console.log("Event listener attached.");
}


function listenerFunction() {
    console.log("addEventListener() Executed!");
    alert("addEventListener works!");
}


// D. removeEventListener()
function removeDemoListener() {

    const button = document.getElementById("listenerButton");

    button.removeEventListener("click", listenerFunction);

    console.log("Event listener removed.");
}


// A separate listener button for the remove demonstration
function setupRemovableListener() {

    const button = document.getElementById("removeDemoButton");

    button.addEventListener("click", removableFunction);
}


function removableFunction() {
    console.log("Removable event listener is active.");
    alert("This listener is active!");
}


function removeRemovableListener() {

    const button = document.getElementById("removeDemoButton");

    button.removeEventListener("click", removableFunction);

    console.log("Removable event listener removed.");
}


// Programmatically trigger click()
function autoAddItem() {

    const button = document.getElementById("addRiceButton");

    button.click();

    console.log("Add to Cart button triggered using click().");
}


// dispatchEvent() demonstration
function triggerCartEvent() {

    const cart = document.getElementById("cartItems");

    const event = new Event("itemAdded");

    cart.dispatchEvent(event);
}


// Listen for custom cart event
function setupCartCustomEvent() {

    const cart = document.getElementById("cartItems");

    cart.addEventListener("itemAdded", function() {
        console.log("Cart Updated using dispatchEvent()!");
        alert("Cart update event detected!");
    });
}


// CustomEvent demonstration
function generateCustomEvent() {

    const orderEvent = new CustomEvent("orderPlaced", {
        detail: {
            orderId: 101,
            status: "Success"
        }
    });

    document.dispatchEvent(orderEvent);
}


document.addEventListener("orderPlaced", function(event) {

    console.log("Custom Event Received!");
    console.log("Order ID:", event.detail.orderId);
    console.log("Order Status:", event.detail.status);

});



// MODULE 5: JAVASCRIPT POPUP BOXES



// A. Alert Box
function showAlert() {

    alert("Welcome to RGUKT Campus Canteen!");

}


// B. Confirm Box
function confirmOrderDemo() {

    const result = confirm("Do you want to place your order?");

    if (result) {
        console.log("Order Confirmed");
        alert("Order Confirmed!");
    } else {
        console.log("Order Cancelled");
        alert("Order Cancelled!");
    }

}


// C. Prompt Box
function getCustomerName() {

    const customerName = prompt("Enter your name:");

    if (customerName === null) {
        console.log("Name entry cancelled.");
        return;
    }

    if (customerName.trim() === "") {
        alert("Please enter a valid name.");
        return;
    }

    console.log("Customer Name:", customerName);

    document.getElementById("customerDisplay").textContent =
        "Welcome, " + customerName + "!";

}


// MINI APPLICATION: FOOD MENU AND SHOPPING CART


// Food menu
const foodMenu = [
    {
        id: 1,
        name: "Veg Fried Rice",
        price: 80
    },
    {
        id: 2,
        name: "Chicken Biryani",
        price: 150
    },
    {
        id: 3,
        name: "Masala Dosa",
        price: 60
    },
    {
        id: 4,
        name: "Sandwich",
        price: 50
    },
    {
        id: 5,
        name: "Fresh Juice",
        price: 40
    }
];


// Display food menu dynamically
function displayFoodMenu() {

    const menuContainer = document.getElementById("foodMenu");

    menuContainer.innerHTML = "";

    foodMenu.forEach(function(food) {

        const foodCard = document.createElement("div");

        foodCard.className = "food-card";

        foodCard.innerHTML = `
            <h3>${food.name}</h3>
            <p>Price: ₹${food.price}</p>
            <button id="addFood${food.id}">
                Add to Cart
            </button>
        `;

        menuContainer.appendChild(foodCard);

        foodCard.querySelector("button").addEventListener("click", function() {
            addFoodToCart(food.id);
        });

    });

}


// Add food to cart
function addFoodToCart(foodId) {

    const selectedFood = foodMenu.find(function(food) {
        return food.id === foodId;
    });

    if (!selectedFood) {
        return;
    }

    const existingItem = cartItems.find(function(item) {
        return item.id === foodId;
    });

    if (existingItem) {

        existingItem.quantity++;

    } else {

        cartItems.push({
            id: selectedFood.id,
            name: selectedFood.name,
            price: selectedFood.price,
            quantity: 1
        });

    }

    updateCart();

    // Notify the application about the cart update
    document.dispatchEvent(new CustomEvent("cartUpdated", {
        detail: {
            foodName: selectedFood.name
        }
    }));

}


// Listen for cart updates
document.addEventListener("cartUpdated", function(event) {

    console.log("Cart Updated!");
    console.log("Selected Food:", event.detail.foodName);

});


// Increase item quantity
function increaseQuantity(foodId) {

    const item = cartItems.find(function(item) {
        return item.id === foodId;
    });

    if (item) {
        item.quantity++;
        updateCart();
    }

}


// Decrease item quantity
function decreaseQuantity(foodId) {

    const item = cartItems.find(function(item) {
        return item.id === foodId;
    });

    if (item) {

        item.quantity--;

        if (item.quantity <= 0) {
            removeItem(foodId);
        } else {
            updateCart();
        }

    }

}


// Remove item from cart
function removeItem(foodId) {

    cartItems = cartItems.filter(function(item) {
        return item.id !== foodId;
    });

    updateCart();

}


// Calculate cart subtotal
function calculateCartSubtotal() {

    let subtotal = 0;

    cartItems.forEach(function(item) {
        subtotal += item.price * item.quantity;
    });

    return subtotal;

}


// Update cart display and bill
function updateCart() {

    const cartContainer = document.getElementById("cartItems");

    cartContainer.innerHTML = "";

    if (cartItems.length === 0) {

        cartContainer.innerHTML = "<p>Your cart is empty.</p>";

    }


    cartItems.forEach(function(item) {

        const itemTotal = item.price * item.quantity;

        const cartRow = document.createElement("div");

        cartRow.className = "cart-row";

        cartRow.innerHTML = `
            <p><strong>${item.name}</strong></p>

            <p>Price: ₹${item.price}</p>

            <p>Quantity: ${item.quantity}</p>

            <p>Subtotal: ₹${itemTotal}</p>

            <button data-action="increase">+</button>

            <button data-action="decrease">-</button>

            <button data-action="remove">Remove</button>
        `;

        cartRow.querySelector('[data-action="increase"]')
            .addEventListener("click", function() {
                increaseQuantity(item.id);
            });

        cartRow.querySelector('[data-action="decrease"]')
            .addEventListener("click", function() {
                decreaseQuantity(item.id);
            });

        cartRow.querySelector('[data-action="remove"]')
            .addEventListener("click", function() {
                removeItem(item.id);
            });

        cartContainer.appendChild(cartRow);

    });


    calculateFinalBill();

}


// Calculate GST, discount and final bill
function calculateFinalBill() {

    const subtotal = calculateCartSubtotal();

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

}


// Search food items
function setupFoodSearch() {

    const searchInput = document.getElementById("foodSearch");

    searchInput.addEventListener("input", function() {

        const searchText = searchInput.value.toLowerCase();

        const filteredFood = foodMenu.filter(function(food) {

            return food.name.toLowerCase().includes(searchText);

        });

        const menuContainer = document.getElementById("foodMenu");

        menuContainer.innerHTML = "";

        filteredFood.forEach(function(food) {

            const foodCard = document.createElement("div");

            foodCard.className = "food-card";

            foodCard.innerHTML = `
                <h3>${food.name}</h3>
                <p>Price: ₹${food.price}</p>
                <button>Add to Cart</button>
            `;

            foodCard.querySelector("button").addEventListener("click", function() {
                addFoodToCart(food.id);
            });

            menuContainer.appendChild(foodCard);

        });

    });

}


// Place final order
function placeOrder() {

    if (cartItems.length === 0) {

        alert("Your cart is empty. Please add food items first.");

        return;

    }


    const confirmation = confirm(
        "Are you sure you want to place this order?"
    );

    if (!confirmation) {

        console.log("Order cancelled.");

        return;

    }


    const customerName = prompt("Please enter your name:");

    if (customerName === null || customerName.trim() === "") {

        alert("Order not placed. Please enter a valid name.");

        return;

    }


    const finalAmount = document.getElementById("finalAmount").textContent;


    alert(
        "Order placed successfully!\n" +
        "Customer: " + customerName.trim() + "\n" +
        "Final Bill: " + finalAmount
    );


    console.log("Order placed successfully!");
    console.log("Customer:", customerName.trim());
    console.log("Final Bill:", finalAmount);


    // Notify the application using CustomEvent
    document.dispatchEvent(new CustomEvent("orderPlaced", {
        detail: {
            customerName: customerName.trim(),
            total: finalAmount
        }
    }));


    // Clear the cart after successful order
    cartItems = [];

    updateCart();

}



// CREATE THE COMPLETE DEMO PAGE USING JAVASCRIPT


function createLabPage() {

    // Add page styling
    const style = document.createElement("style");

    style.textContent = `
        body {
            font-family: Arial, sans-serif;
            margin: 25px;
            background: #f4f6f9;
            color: #222;
        }

        h1, h2 {
            color: #17365d;
        }

        section {
            background: white;
            padding: 18px;
            margin: 18px 0;
            border-radius: 10px;
            border: 1px solid #ddd;
        }

        button {
            padding: 9px 14px;
            margin: 5px;
            border: none;
            border-radius: 5px;
            background: #1769aa;
            color: white;
            cursor: pointer;
        }

        button:hover {
            background: #0d4777;
        }

        input {
            padding: 9px;
            margin: 7px;
        }

        .food-card, .cart-row {
            background: #f8fafc;
            border: 1px solid #ddd;
            padding: 12px;
            margin: 10px 0;
            border-radius: 7px;
        }

        .food-card {
            display: inline-block;
            min-width: 190px;
        }

        #mouseDemoCard {
            padding: 20px;
            border: 1px solid #aaa;
            cursor: pointer;
            background: white;
        }

        .bill {
            line-height: 2;
            font-size: 17px;
        }
    `;

    document.head.appendChild(style);


    // Create the page content
    document.body.innerHTML = `

        <h1>RGUKT Campus Canteen</h1>


        <section>
            <h2>Module 1: Variables and Scope</h2>

            <p>Demonstrate var, let, const and different scopes.</p>

            <button onclick="exploreVariableScope()">
                Explore Variable Scope
            </button>
        </section>


        <section>
            <h2>Module 2: JavaScript Functions</h2>

            <button onclick="exploreFunctions()">
                Execute Functions
            </button>

            <button id="anonymousDemoButton">
                Test Anonymous Function
            </button>
        </section>


        <section>
            <h2>Module 3: JavaScript Events</h2>

            <h3>Mouse Events</h3>

            <div id="mouseDemoCard">
                Click, double-click or move your mouse over this card.
            </div>

            <button onclick="setupMouseEvents()">
                Test Mouse Events
            </button>


            <h3>Keyboard Events</h3>

            <input
                type="text"
                id="keyboardInput"
                placeholder="Type something here"
            >

            <button onclick="setupKeyboardEvents()">
                Enable Keyboard Events
            </button>


            <h3>Form Events</h3>

            <form id="demoForm">

                <input
                    type="text"
                    id="customerName"
                    placeholder="Enter your name"
                >

                <button type="submit">Submit Form</button>

            </form>

            <button onclick="setupFormEvents()">
                Enable Form Events
            </button>
        </section>


        <section>
            <h2>Module 4: Event Handling and Event Triggers</h2>

            <h3>Inline Event Handling</h3>

            <button onclick="inlineEventDemo()">
                Test Inline Event
            </button>


            <h3>DOM Event Property</h3>

            <button id="domEventButton">
                Test DOM Event Property
            </button>


            <h3>addEventListener and removeEventListener</h3>

            <button id="listenerButton">
                Test Event Listener
            </button>

            <button onclick="setupAddEventListener()">
                Attach Event Listener
            </button>

            <button onclick="removeDemoListener()">
                Remove Event Listener
            </button>


            <h3>Remove a Separate Listener</h3>

            <button id="removeDemoButton">
                Test Removable Listener
            </button>

            <button onclick="setupRemovableListener()">
                Attach Removable Listener
            </button>

            <button onclick="removeRemovableListener()">
                Remove Removable Listener
            </button>


            <h3>Programmatic Event Triggers</h3>

            <button onclick="autoAddItem()">
                Auto Add Veg Fried Rice
            </button>

            <button onclick="triggerCartEvent()">
                Trigger dispatchEvent()
            </button>

            <button onclick="generateCustomEvent()">
                Generate Custom Event
            </button>
        </section>


        <section>
            <h2>Module 5: Popup Boxes</h2>

            <button onclick="showAlert()">
                Alert Box
            </button>

            <button onclick="confirmOrderDemo()">
                Confirm Box
            </button>

            <button onclick="getCustomerName()">
                Prompt Box
            </button>

            <p id="customerDisplay"></p>
        </section>


        <section>
            <h2>Food Menu</h2>

            <input
                type="text"
                id="foodSearch"
                placeholder="Search food items"
            >

            <div id="foodMenu"></div>
        </section>


        <section>
            <h2>Shopping Cart</h2>

            <div id="cartItems">
                Your cart is empty.
            </div>
        </section>


        <section>
            <h2>Final Bill</h2>

            <div class="bill">

                <p>Subtotal: <strong id="subtotal">₹0.00</strong></p>

                <p>Discount (10%): <strong id="discount">₹0.00</strong></p>

                <p>GST (5%): <strong id="gst">₹0.00</strong></p>

                <hr>

                <p>Final Amount: <strong id="finalAmount">₹0.00</strong></p>

            </div>

            <button onclick="placeOrder()">
                Place Order
            </button>
        </section>

    `;


    // Set up demonstrations
    setupAnonymousFunction();

    setupDOMEvent();

    setupAddEventListener();

    setupCartCustomEvent();

    setupRemovableListener();


    // Display the food menu
    displayFoodMenu();

    // Set up food search
    setupFoodSearch();

    // Display an empty cart
    updateCart();

}


// APPLICATION INITIALIZATION


(function initializeCanteenApplication() {

    createLabPage();

    console.log("================================");
    console.log(canteenName);
    console.log("Application is ready!");
    console.log("================================");

})();