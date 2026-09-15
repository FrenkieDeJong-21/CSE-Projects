/* =========================================
   GOLDEN EAGLES
   WEBSITE JAVASCRIPT
   ========================================= */


/* CART */

let cart = [];


function updateCart() {

    const cartCount =
        document.getElementById("cartCount");

    let count = 0;

    cart.forEach(function(item) {
        count += item.quantity;
    });

    cartCount.textContent = count;

    displayCart();
}


function addToCart(name, price) {

    const existingItem =
        cart.find(function(item) {
            return item.name === name;
        });


    if (existingItem) {

        existingItem.quantity++;

    } else {

        cart.push({
            name: name,
            price: price,
            quantity: 1
        });

    }


    updateCart();

    alert(name + " has been added to your cart.");
}


function removeFromCart(index) {

    cart.splice(index, 1);

    updateCart();
}


function displayCart() {

    const cartItems =
        document.getElementById("cartItems");

    const cartTotal =
        document.getElementById("cartTotal");


    if (cart.length === 0) {

        cartItems.innerHTML =
            "<p>Your cart is empty.</p>";

        cartTotal.textContent = "0";

        return;
    }


    cartItems.innerHTML = "";

    let total = 0;


    cart.forEach(function(item, index) {

        const itemTotal =
            item.price * item.quantity;

        total += itemTotal;


        const div =
            document.createElement("div");

        div.className = "cart-item";


        div.innerHTML = `
            <div>
                <strong>${item.name}</strong>
                <p>
                    ₹${item.price.toLocaleString("en-IN")}
                    × ${item.quantity}
                </p>
            </div>

            <button
                class="remove-item"
                data-index="${index}"
            >
                Remove
            </button>
        `;


        cartItems.appendChild(div);

    });


    cartTotal.textContent =
        total.toLocaleString("en-IN");


    document
        .querySelectorAll(".remove-item")
        .forEach(function(button) {

            button.addEventListener(
                "click",
                function() {

                    removeFromCart(
                        Number(button.dataset.index)
                    );

                }
            );

        });

}


/* ADD TO CART BUTTONS */

document
    .querySelectorAll(".add-cart")
    .forEach(function(button) {

        button.addEventListener(
            "click",
            function() {

                const name =
                    button.dataset.name;

                const price =
                    Number(button.dataset.price);

                addToCart(name, price);

            }
        );

    });


/* CART MODAL */

document
    .getElementById("cartButton")
    .addEventListener(
        "click",
        function() {

            updateCart();

            openModal("cartModal");

        }
    );


/* LOGIN */

document
    .getElementById("loginButton")
    .addEventListener(
        "click",
        function() {

            openModal("loginModal");

        }
    );


/* MODAL OPEN */

function openModal(id) {

    const modal =
        document.getElementById(id);

    modal.classList.add("active");

}


/* MODAL CLOSE */

document
    .querySelectorAll(".close-modal")
    .forEach(function(button) {

        button.addEventListener(
            "click",
            function() {

                const modalId =
                    button.dataset.close;

                document
                    .getElementById(modalId)
                    .classList.remove("active");

            }
        );

    });


/* CLOSE MODAL WHEN CLICKING OUTSIDE */

document
    .querySelectorAll(".modal")
    .forEach(function(modal) {

        modal.addEventListener(
            "click",
            function(event) {

                if (event.target === modal) {

                    modal.classList.remove("active");

                }

            }
        );

    });


/* SEARCH */

document
    .getElementById("searchButton")
    .addEventListener(
        "click",
        searchProducts
    );


document
    .getElementById("searchInput")
    .addEventListener(
        "keydown",
        function(event) {

            if (event.key === "Enter") {

                searchProducts();

            }

        }
    );


function searchProducts() {

    const search =
        document
            .getElementById("searchInput")
            .value
            .toLowerCase()
            .trim();


    const products =
        document.querySelectorAll(".product");


    let found = false;


    products.forEach(function(product) {

        const name =
            product.dataset.name.toLowerCase();

        const category =
            product.dataset.category.toLowerCase();

        const text =
            product.textContent.toLowerCase();


        if (
            search === "" ||
            name.includes(search) ||
            category.includes(search) ||
            text.includes(search)
        ) {

            product.style.display = "block";

            found = true;

        } else {

            product.style.display = "none";

        }

    });


    const message =
        document.getElementById("productMessage");


    if (search === "") {

        message.textContent =
            "Explore products available through Golden Eagles.";

    } else if (found) {

        message.textContent =
            "Showing products matching: " + search;

    } else {

        message.textContent =
            "No products found for: " + search;

    }


    document
        .getElementById("products")
        .scrollIntoView({
            behavior: "smooth"
        });

}


/* CATEGORY FILTER */

document
    .querySelectorAll(".category")
    .forEach(function(categoryButton) {

        categoryButton.addEventListener(
            "click",
            function() {

                const category =
                    categoryButton.dataset.category;

                filterCategory(category);

            }
        );

    });


function filterCategory(category) {

    const products =
        document.querySelectorAll(".product");


    products.forEach(function(product) {

        if (
            product.dataset.category === category
        ) {

            product.style.display = "block";

        } else {

            product.style.display = "none";

        }

    });


    document
        .getElementById("productMessage")
        .textContent =
        "Showing products in " + category;


    document
        .getElementById("products")
        .scrollIntoView({
            behavior: "smooth"
        });

}


/* SHOP NOW */

document
    .getElementById("shopButton")
    .addEventListener(
        "click",
        function() {

            document
                .getElementById("products")
                .scrollIntoView({
                    behavior: "smooth"
                });

        }
    );


/* DELIVERY FORM */

document
    .getElementById("deliveryButton")
    .addEventListener(
        "click",
        function() {

            openModal("deliveryModal");

        }
    );


document
    .getElementById("requestDelivery")
    .addEventListener(
        "click",
        function() {

            openModal("deliveryModal");

        }
    );


/* DELIVERY REQUEST */

document
    .getElementById("deliveryForm")
    .addEventListener(
        "submit",
        function(event) {

            event.preventDefault();


            const name =
                document
                    .getElementById("senderName")
                    .value;


            const trackingNumber =
                "GE" +
                Math.floor(
                    100000000 +
                    Math.random() * 900000000
                );


            alert(
                "Delivery request received!\n\n" +
                "Customer: " +
                name +
                "\n\n" +
                "Your tracking number is:\n" +
                trackingNumber
            );


            document
                .getElementById("deliveryForm")
                .reset();


            document
                .getElementById("deliveryModal")
                .classList.remove("active");

        }
    );


/* TRACKING */

document
    .getElementById("trackingButton")
    .addEventListener(
        "click",
        trackOrder
    );


document
    .getElementById("trackingInput")
    .addEventListener(
        "keydown",
        function(event) {

            if (event.key === "Enter") {

                trackOrder();

            }

        }
    );


function trackOrder() {

    const input =
        document
            .getElementById("trackingInput");

    const result =
        document
            .getElementById("trackingResult");


    const number =
        input.value.trim().toUpperCase();


    if (number === "") {

        result.textContent =
            "Please enter your tracking number.";

        return;

    }


    if (!number.startsWith("GE")) {

        result.textContent =
            "Invalid tracking number. Golden Eagles numbers begin with GE.";

        return;

    }


    result.innerHTML = `
        <p>
            📦 Tracking Number:
            <strong>${number}</strong>
        </p>

        <p>
            🚚 Status:
            Shipment is being processed.
        </p>

        <p>
            📍 Current Location:
            Golden Eagles Logistics Network
        </p>
    `;

}


/* LOGIN */

document
    .getElementById("loginForm")
    .addEventListener(
        "submit",
        function(event) {

            event.preventDefault();


            const email =
                document
                    .getElementById("loginEmail")
                    .value;


            alert(
                "Login submitted for " + email
            );


            document
                .getElementById("loginForm")
                .reset();


            document
                .getElementById("loginModal")
                .classList.remove("active");

        }
    );


/* CONTACT FORM */

document
    .getElementById("contactForm")
    .addEventListener(
        "submit",
        function(event) {

            event.preventDefault();


            const name =
                document
                    .getElementById("contactName")
                    .value;


            alert(
                "Thank you, " +
                name +
                ". Your message has been received."
            );


            document
                .getElementById("contactForm")
                .reset();

        }
    );


/* CHECKOUT */

document
    .getElementById("checkoutButton")
    .addEventListener(
        "click",
        function() {

            if (cart.length === 0) {

                alert(
                    "Your cart is empty."
                );

                return;

            }


            alert(
                "Checkout selected.\n\n" +
                "A real checkout system will require " +
                "a backend, customer accounts, " +
                "orders and a payment gateway."
            );

        }
    );


/* INITIALIZE */

updateCart();