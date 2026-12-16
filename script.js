
/* =====================================
   MY ONLINE MEAL - JAVASCRIPT
===================================== */

document.addEventListener("DOMContentLoaded", function () {

    // =================================
    // ELEMENTS
    // =================================

    const menuToggle = document.getElementById("menu-toggle");
    const navLinks = document.getElementById("nav-links");
    const cartCount = document.getElementById("cart-count");
    const orderItems = document.getElementById("order-items");
    const cartTotal = document.getElementById("cart-total");
    const reviewOrder = document.getElementById("review-order");
    const orderMessage = document.getElementById("order-message");
    const contactForm = document.getElementById("contact-form");
    const formMessage = document.getElementById("form-message");
    const backToTop = document.getElementById("back-to-top");
    const currentYear = document.getElementById("current-year");


    // =================================
    // CURRENT YEAR
    // =================================

    if (currentYear) {
        currentYear.textContent = new Date().getFullYear();
    }


    // =================================
    // MOBILE NAVIGATION
    // =================================

    if (menuToggle && navLinks) {

        menuToggle.addEventListener("click", function () {

            const isOpen = navLinks.classList.toggle("active");

            menuToggle.setAttribute("aria-expanded", isOpen);

            menuToggle.setAttribute(
                "aria-label",
                isOpen ? "Close navigation" : "Open navigation"
            );

        });


        // Close menu after clicking a link

        navLinks.querySelectorAll("a").forEach(function (link) {

            link.addEventListener("click", function () {

                navLinks.classList.remove("active");

                menuToggle.setAttribute("aria-expanded", "false");

                menuToggle.setAttribute(
                    "aria-label",
                    "Open navigation"
                );

            });

        });


        // Close menu using Escape key

        document.addEventListener("keydown", function (event) {

            if (event.key === "Escape") {

                navLinks.classList.remove("active");

                menuToggle.setAttribute("aria-expanded", "false");

            }

        });

    }


    // =================================
    // SHOPPING CART
    // =================================

    let cart = [];

    const currency = new Intl.NumberFormat("en-IN", {
        style: "currency",
        currency: "INR",
        maximumFractionDigits: 0
    });


    // Update cart display

    function updateCart() {

        if (!orderItems || !cartCount || !cartTotal) {
            return;
        }

        orderItems.replaceChildren();

        let total = 0;
        let totalQuantity = 0;


        // Empty cart

        if (cart.length === 0) {

            const emptyMessage = document.createElement("p");

            emptyMessage.className = "empty-cart";

            emptyMessage.textContent =
                "Your basket is empty. Explore our menu to add something delicious!";

            orderItems.appendChild(emptyMessage);

        }


        // Display cart items

        cart.forEach(function (item, index) {

            const itemTotal = item.price * item.quantity;

            total += itemTotal;

            totalQuantity += item.quantity;


            const row = document.createElement("div");

            row.className = "cart-row";


            const product = document.createElement("div");

            product.className = "cart-product";


            const name = document.createElement("strong");

            name.textContent = item.name;


            const price = document.createElement("small");

            price.textContent =
                currency.format(item.price) + " each";


            product.appendChild(name);

            product.appendChild(price);


            const controls = document.createElement("div");

            controls.className = "cart-controls";


            const decreaseButton = document.createElement("button");

            decreaseButton.type = "button";

            decreaseButton.textContent = "−";

            decreaseButton.setAttribute(
                "aria-label",
                "Decrease " + item.name
            );

            decreaseButton.addEventListener("click", function () {

                changeQuantity(index, -1);

            });


            const quantity = document.createElement("span");

            quantity.textContent = item.quantity;


            const increaseButton = document.createElement("button");

            increaseButton.type = "button";

            increaseButton.textContent = "+";

            increaseButton.setAttribute(
                "aria-label",
                "Increase " + item.name
            );

            increaseButton.addEventListener("click", function () {

                changeQuantity(index, 1);

            });


            const itemPrice = document.createElement("strong");

            itemPrice.textContent = currency.format(itemTotal);


            controls.append(
                decreaseButton,
                quantity,
                increaseButton,
                itemPrice
            );


            row.append(product, controls);

            orderItems.appendChild(row);

        });


        // Update total and counter

        cartCount.textContent = totalQuantity;

        cartTotal.textContent = currency.format(total);

    }


    // =================================
    // ADD FOOD TO CART
    // =================================

    document.querySelectorAll(".add-btn").forEach(function (button) {

        button.addEventListener("click", function () {

            const name = button.dataset.name;

            const price = Number(button.dataset.price);

            if (!name || !Number.isFinite(price) || price <= 0) {
                return;
            }

            const existingItem = cart.find(function (item) {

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

            if (orderMessage) {

                orderMessage.textContent =
                    name + " added to your demo basket!";

            }


            // Button feedback

            const originalText = button.innerHTML;

            button.innerHTML = "Added ✓";

            button.disabled = true;

            setTimeout(function () {

                button.innerHTML = originalText;

                button.disabled = false;

            }, 800);


        });

    });


    // =================================
    // CHANGE ITEM QUANTITY
    // =================================

    function changeQuantity(index, amount) {

        if (!cart[index]) {
            return;
        }

        cart[index].quantity += amount;

        if (cart[index].quantity <= 0) {

            cart.splice(index, 1);

        }

        updateCart();

    }


    // =================================
    // REVIEW DEMO ORDER
    // =================================

    if (reviewOrder) {

        reviewOrder.addEventListener("click", function () {

            if (cart.length === 0) {

                orderMessage.textContent =
                    "Your basket is empty. Please add a food item first.";

                return;

            }


            const total = cart.reduce(function (sum, item) {

                return sum + item.price * item.quantity;

            }, 0);


            orderMessage.textContent =
                "Demo order reviewed! Total: " +
                currency.format(total) +
                ". No actual order or payment was placed.";

        });

    }


    // =================================
    // CONTACT FORM
    // =================================

    if (contactForm) {

        contactForm.addEventListener("submit", function (event) {

            event.preventDefault();


            if (!contactForm.checkValidity()) {

                contactForm.reportValidity();

                return;

            }


            const name = document.getElementById("name").value.trim();

            formMessage.textContent =
                "Thank you, " + name +
                "! This is a demo form. Your message has not been sent.";

            formMessage.className = "form-message success";


            contactForm.reset();

        });

    }


    // =================================
    // BACK TO TOP BUTTON
    // =================================

    if (backToTop) {

        window.addEventListener("scroll", function () {

            if (window.scrollY > 400) {

                backToTop.classList.add("show");

            } else {

                backToTop.classList.remove("show");

            }

        });


        backToTop.addEventListener("click", function () {

            window.scrollTo({
                top: 0,
                behavior: "smooth"
            });

        });

    }


    // =================================
    // INITIALIZE
    // =================================

    updateCart();

    console.log("My Online Meal Website is Working!");

});
