/* =========================================================
   SPARKLE CRACKERS - COMPLETE SCRIPT.JS
   ========================================================= */


/* =========================================================
   PRODUCT DATA
   ========================================================= */

const products = [

    {
        id: 1,
        name: "Electric Sparklers",
        category: "sparkler",
        price: 60,
        image: "img1.jpg"
    },

    {
        id: 2,
        name: "Flower Pot",
        category: "flowerpot",
        price: 120,
        image: "img2.jpg"
    },

    {
        id: 3,
        name: "Sky Rocket",
        category: "rocket",
        price: 180,
        image: "img3.jpg"
    },

    {
        id: 4,
        name: "Ground Chakkar",
        category: "chakkar",
        price: 80,
        image: "img4.jpg"
    },

    {
        id: 5,
        name: "Festival Cracker Box",
        category: "box",
        price: 500,
        image: "img5.jpg"
    },

    {
        id: 6,
        name: "Colour Sparklers",
        category: "sparkler",
        price: 90,
        image: "img6.jpg"
    },

    {
        id: 7,
        name: "Mini Rocket Pack",
        category: "rocket",
        price: 250,
        image: "img7.jpg"
    },

    {
        id: 8,
        name: "Grand Celebration Box",
        category: "box",
        price: 850,
        image: "img8.jpg"
    }

];


/* =========================================================
   LOCAL STORAGE HELPERS
   ========================================================= */

function getCart() {

    try {

        return JSON.parse(
            localStorage.getItem("crackerCart")
        ) || [];

    } catch (error) {

        return [];

    }

}


function saveCart(cart) {

    localStorage.setItem(
        "crackerCart",
        JSON.stringify(cart)
    );

    updateCartCount();

}


/* =========================================================
   CART COUNT
   ========================================================= */

function updateCartCount() {

    const cart = getCart();

    const count = cart.reduce(
        (total, item) =>
            total + Number(item.quantity || 0),
        0
    );

    const cartCount =
        document.getElementById("cart-count");

    if (cartCount) {

        cartCount.textContent = count;

    }

}


/* =========================================================
   ADD TO CART
   Compatible with products.html
   ========================================================= */

function addToCart(name, price, image) {

    let cart = getCart();

    const existingItem = cart.find(
        item => item.name === name
    );


    if (existingItem) {

        existingItem.quantity =
            Number(existingItem.quantity) + 1;

    } else {

        cart.push({

            id: Date.now() + Math.random(),

            name: name,

            price: Number(price),

            image: image,

            quantity: 1

        });

    }


    saveCart(cart);

    showNotification(
        name + " added to cart!"
    );

}


/* =========================================================
   PRODUCT SEARCH
   ========================================================= */

function searchProducts() {

    const searchInput =
        document.getElementById("productSearch");

    if (!searchInput) return;


    const searchText =
        searchInput.value
            .toLowerCase()
            .trim();


    const cards =
        document.querySelectorAll(".product-card");


    let found = 0;


    cards.forEach(card => {

        const name =
            (card.dataset.name || "")
                .toLowerCase();


        const category =
            (card.dataset.category || "")
                .toLowerCase();


        const description =
            (
                card.querySelector("p")?.textContent
                || ""
            ).toLowerCase();


        const visible =
            name.includes(searchText) ||
            category.includes(searchText) ||
            description.includes(searchText);


        if (visible) {

            card.style.display = "";

            found++;

        } else {

            card.style.display = "none";

        }

    });


    const noProducts =
        document.getElementById("noProducts");


    if (noProducts) {

        noProducts.style.display =
            found === 0 ? "block" : "none";

    }

}


/* =========================================================
   FILTER PRODUCTS
   ========================================================= */

function filterProducts(category, button) {

    const cards =
        document.querySelectorAll(".product-card");


    const searchInput =
        document.getElementById("productSearch");


    if (searchInput) {

        searchInput.value = "";

    }


    document
        .querySelectorAll(".filter-btn")
        .forEach(btn => {

            btn.classList.remove("active");

        });


    if (button) {

        button.classList.add("active");

    }


    let found = 0;


    cards.forEach(card => {

        const cardCategory =
            card.dataset.category || "";


        if (
            category === "all" ||
            cardCategory === category
        ) {

            card.style.display = "";

            found++;

        } else {

            card.style.display = "none";

        }

    });


    const noProducts =
        document.getElementById("noProducts");


    if (noProducts) {

        noProducts.style.display =
            found === 0 ? "block" : "none";

    }

}


/* =========================================================
   CART TOTAL
   ========================================================= */

function calculateSubtotal() {

    const cart = getCart();

    return cart.reduce(
        (total, item) =>
            total +
            Number(item.price) *
            Number(item.quantity),
        0
    );

}


function calculateTotal() {

    const subtotal =
        calculateSubtotal();

    const delivery =
        subtotal > 0 ? 50 : 0;

    return subtotal + delivery;

}


/* =========================================================
   DISPLAY CART
   ========================================================= */

function displayCart() {

    const cartContainer =
        document.getElementById("cartItems");


    if (!cartContainer) return;


    const cart = getCart();


    if (cart.length === 0) {

        cartContainer.innerHTML = `

            <div class="empty-cart">

                <h2>🛒 Your Cart is Empty</h2>

                <p>
                    Add some crackers to your cart.
                </p>

                <a href="products.html">
                    Continue Shopping
                </a>

            </div>

        `;

        updateCartTotal();

        return;

    }


    cartContainer.innerHTML = "";


    cart.forEach(item => {

        const itemTotal =
            Number(item.price) *
            Number(item.quantity);


        const cartItem =
            document.createElement("div");


        cartItem.className = "cart-item";


        cartItem.innerHTML = `

            <div class="cart-item-image">

                <img
                    src="${item.image}"
                    alt="${item.name}"
                >

            </div>


            <div class="cart-item-info">

                <h3>
                    ${item.name}
                </h3>

                <p>
                    ₹${Number(item.price).toFixed(2)}
                </p>

            </div>


            <div class="quantity-control">

                <button
                    type="button"
                    onclick="changeQuantity(
                        ${item.id},
                        -1
                    )"
                >
                    −
                </button>

                <span>
                    ${item.quantity}
                </span>

                <button
                    type="button"
                    onclick="changeQuantity(
                        ${item.id},
                        1
                    )"
                >
                    +
                </button>

            </div>


            <div class="cart-item-total">

                ₹${itemTotal.toFixed(2)}

            </div>


            <button
                type="button"
                class="remove-item-btn"
                onclick="removeFromCart(${item.id})"
            >
                🗑️
            </button>

        `;


        cartContainer.appendChild(cartItem);

    });


    updateCartTotal();

}


/* =========================================================
   CHANGE QUANTITY
   ========================================================= */

function changeQuantity(id, change) {

    let cart = getCart();


    const item =
        cart.find(
            product =>
                Number(product.id) === Number(id)
        );


    if (!item) return;


    item.quantity =
        Number(item.quantity) + Number(change);


    if (item.quantity <= 0) {

        cart = cart.filter(
            product =>
                Number(product.id) !== Number(id)
        );

    }


    saveCart(cart);

    displayCart();

}


/* =========================================================
   REMOVE ITEM
   ========================================================= */

function removeFromCart(id) {

    let cart = getCart();


    cart = cart.filter(
        item =>
            Number(item.id) !== Number(id)
    );


    saveCart(cart);

    displayCart();

    showNotification(
        "Item removed from cart."
    );

}


/* =========================================================
   CLEAR CART
   ========================================================= */

function clearCart() {

    const cart = getCart();


    if (cart.length === 0) {

        return;

    }


    if (
        !confirm(
            "Are you sure you want to clear your cart?"
        )
    ) {

        return;

    }


    localStorage.removeItem(
        "crackerCart"
    );


    updateCartCount();

    displayCart();

}


/* =========================================================
   UPDATE CART TOTAL DISPLAY
   ========================================================= */

function updateCartTotal() {

    const subtotal =
        calculateSubtotal();


    const delivery =
        subtotal > 0 ? 50 : 0;


    const total =
        subtotal + delivery;


    const subtotalElement =
        document.getElementById("cart-subtotal");


    const deliveryElement =
        document.getElementById("delivery-charge");


    const totalElement =
        document.getElementById("cart-total");


    if (subtotalElement) {

        subtotalElement.textContent =
            "₹" + subtotal.toFixed(2);

    }


    if (deliveryElement) {

        deliveryElement.textContent =
            "₹" + delivery.toFixed(2);

    }


    if (totalElement) {

        totalElement.textContent =
            "₹" + total.toFixed(2);

    }

}


/* =========================================================
   REGISTER
   ========================================================= */

function setupRegister() {

    const form =
        document.getElementById("registerForm");


    if (!form) return;


    form.addEventListener(
        "submit",
        function(event) {

            event.preventDefault();


            const name =
                document.getElementById(
                    "registerName"
                )?.value.trim();


            const email =
                document.getElementById(
                    "registerEmail"
                )?.value.trim()
                .toLowerCase();


            const phone =
                document.getElementById(
                    "registerPhone"
                )?.value.trim();


            const password =
                document.getElementById(
                    "registerPassword"
                )?.value;


            const confirmPassword =
                document.getElementById(
                    "confirmPassword"
                )?.value;


            if (
                !name ||
                !email ||
                !phone ||
                !password
            ) {

                alert(
                    "Please fill all fields."
                );

                return;

            }


            if (password.length < 6) {

                alert(
                    "Password must contain at least 6 characters."
                );

                return;

            }


            if (
                password !== confirmPassword
            ) {

                alert(
                    "Passwords do not match."
                );

                return;

            }


            let users =
                JSON.parse(
                    localStorage.getItem(
                        "crackerUsers"
                    )
                ) || [];


            const existingUser =
                users.find(
                    user =>
                        user.email === email
                );


            if (existingUser) {

                alert(
                    "This email is already registered."
                );

                return;

            }


            const newUser = {

                id: Date.now(),

                name: name,

                email: email,

                phone: phone,

                password: password

            };


            users.push(newUser);


            localStorage.setItem(
                "crackerUsers",
                JSON.stringify(users)
            );


            alert(
                "Registration successful!"
            );


            window.location.href =
                "login.html";

        }
    );

}


/* =========================================================
   LOGIN
   ========================================================= */

function setupLogin() {

    const form =
        document.getElementById("loginForm");


    if (!form) return;


    form.addEventListener(
        "submit",
        function(event) {

            event.preventDefault();


            const email =
                document.getElementById(
                    "loginEmail"
                )?.value.trim()
                .toLowerCase();


            const password =
                document.getElementById(
                    "loginPassword"
                )?.value;


            if (!email || !password) {

                alert(
                    "Please enter email and password."
                );

                return;

            }


            const users =
                JSON.parse(
                    localStorage.getItem(
                        "crackerUsers"
                    )
                ) || [];


            const user =
                users.find(
                    account =>
                        account.email === email &&
                        account.password === password
                );


            if (!user) {

                alert(
                    "Invalid email or password."
                );

                return;

            }


            /* Save logged-in account */

            localStorage.setItem(
                "loggedInUser",
                JSON.stringify(user)
            );


            alert(
                "Login successful!"
            );


            window.location.href =
                "index.html";

        }
    );

}


/* =========================================================
   GET LOGGED-IN USER
   ========================================================= */

function getLoggedInUser() {

    try {

        return JSON.parse(
            localStorage.getItem(
                "loggedInUser"
            )
        );

    } catch (error) {

        return null;

    }

}


/* =========================================================
   UPDATE LOGIN / ACCOUNT AREA
   ========================================================= */

function updateLoginLink() {

    const loginLink =
        document.getElementById(
            "loginLink"
        );


    const logoutBtn =
        document.getElementById(
            "logoutBtn"
        );


    const user =
        getLoggedInUser();


    if (user) {

        /* Logged in */

        if (loginLink) {

            loginLink.textContent =
                "👤 " + user.name;

            loginLink.href =
                "myorder.html";

        }


        if (logoutBtn) {

            logoutBtn.style.display =
                "inline-block";

        }

    } else {

        /* Logged out */

        if (loginLink) {

            loginLink.textContent =
                "Login";

            loginLink.href =
                "login.html";

        }


        if (logoutBtn) {

            logoutBtn.style.display =
                "none";

        }

    }

}


/* =========================================================
   LOGOUT / SIGN OUT
   ========================================================= */

function logoutUser() {

    const confirmLogout =
        confirm(
            "Are you sure you want to sign out?"
        );


    if (!confirmLogout) {

        return;

    }


    /* Remove logged-in account */

    localStorage.removeItem(
        "loggedInUser"
    );


    /* Update navigation immediately */

    updateLoginLink();


    alert(
        "Logged out successfully."
    );


    window.location.href =
        "index.html";

}


/* =========================================================
   PLACE ORDER
   ========================================================= */

function placeOrder() {

    const user =
        getLoggedInUser();


    /* Login check */

    if (!user) {

        alert(
            "Please login before placing your order."
        );


        window.location.href =
            "login.html";


        return;

    }


    const cart =
        getCart();


    /* Empty cart check */

    if (cart.length === 0) {

        alert(
            "Your cart is empty."
        );

        return;

    }


    const subtotal =
        calculateSubtotal();


    const delivery =
        50;


    const total =
        subtotal + delivery;


    let orders =
        JSON.parse(
            localStorage.getItem(
                "crackerOrders"
            )
        ) || [];


    const order = {

        id:
            "ORD" + Date.now(),

        userId:
            user.id,

        customer:
            user.name,

        email:
            user.email,

        phone:
            user.phone,

        items:
            cart,

        subtotal:
            subtotal,

        delivery:
            delivery,

        total:
            total,

        status:
            "Confirmed",

        date:
            new Date().toLocaleString()

    };


    orders.push(order);


    localStorage.setItem(
        "crackerOrders",
        JSON.stringify(orders)
    );


    /* Empty cart */

    localStorage.removeItem(
        "crackerCart"
    );


    updateCartCount();


    alert(
        "🎉 Order placed successfully!\n\n" +
        "Order ID: " +
        order.id +
        "\n" +
        "Total: ₹" +
        total.toFixed(2)
    );


    window.location.href =
        "myorder.html";

}


/* =========================================================
   DISPLAY MY ORDERS
   ========================================================= */

function displayMyOrders() {

    const ordersContainer =
        document.getElementById(
            "ordersList"
        );


    if (!ordersContainer) return;


    const user =
        getLoggedInUser();


    if (!user) {

        ordersContainer.innerHTML = `

            <div class="empty-orders">

                <h2>🔐 Login Required</h2>

                <p>
                    Please login to view your orders.
                </p>

                <a href="login.html">
                    Login
                </a>

            </div>

        `;


        return;

    }


    const allOrders =
        JSON.parse(
            localStorage.getItem(
                "crackerOrders"
            )
        ) || [];


    const userOrders =
        allOrders.filter(
            order =>
                Number(order.userId) ===
                Number(user.id)
        );


    if (userOrders.length === 0) {

        ordersContainer.innerHTML = `

            <div class="empty-orders">

                <h2>📦 No Orders Yet</h2>

                <p>
                    Start shopping to see your orders here.
                </p>

                <a href="products.html">
                    Shop Now
                </a>

            </div>

        `;


        return;

    }


    ordersContainer.innerHTML = "";


    userOrders
        .slice()
        .reverse()
        .forEach(order => {

            const orderCard =
                document.createElement(
                    "div"
                );


            orderCard.className =
                "order-card";


            let itemsHTML = "";


            order.items.forEach(item => {

                itemsHTML += `

                    <div class="order-item">

                        <img
                            src="${item.image}"
                            alt="${item.name}"
                        >

                        <div>

                            <h4>
                                ${item.name}
                            </h4>

                            <p>
                                ₹${Number(item.price).toFixed(2)}
                                ×
                                ${item.quantity}
                            </p>

                        </div>

                    </div>

                `;

            });


            orderCard.innerHTML = `

                <div class="order-header">

                    <h3>
                        Order #${order.id}
                    </h3>

                    <span>
                        ${order.status}
                    </span>

                </div>

                <p>
                    ${order.date}
                </p>

                <div class="order-items">

                    ${itemsHTML}

                </div>

                <div class="order-total">

                    Total:
                    ₹${Number(order.total).toFixed(2)}

                </div>

            `;


            ordersContainer.appendChild(
                orderCard
            );

        });

}


/* =========================================================
   NOTIFICATION
   ========================================================= */

function showNotification(message) {

    const oldNotification =
        document.querySelector(
            ".site-notification"
        );


    if (oldNotification) {

        oldNotification.remove();

    }


    const notification =
        document.createElement(
            "div"
        );


    notification.className =
        "site-notification";


    notification.textContent =
        message;


    notification.style.position =
        "fixed";

    notification.style.top =
        "90px";

    notification.style.right =
        "20px";

    notification.style.zIndex =
        "99999";

    notification.style.padding =
        "14px 20px";

    notification.style.borderRadius =
        "10px";

    notification.style.background =
        "#ffae00";

    notification.style.color =
        "#111";

    notification.style.fontWeight =
        "600";


    document.body.appendChild(
        notification
    );


    setTimeout(
        function() {

            notification.remove();

        },
        2000
    );

}


/* =========================================================
   PAGE LOAD
   ========================================================= */

document.addEventListener(
    "DOMContentLoaded",
    function() {

        /* Cart */

        updateCartCount();

        displayCart();


        /* Account */

        setupRegister();

        setupLogin();

        updateLoginLink();


        /* Orders */

        displayMyOrders();

    }
);