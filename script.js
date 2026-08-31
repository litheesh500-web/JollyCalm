// ========================================
// JOLLY CALM - JAVASCRIPT
// ========================================


// ========================================
// CART
// ========================================

let cart = [];


// ========================================
// SHOP NOW
// ========================================

const shopButton = document.querySelector(".shop-btn");

if (shopButton) {

    shopButton.addEventListener("click", function () {

        const flavourSection =
            document.querySelector("#flavours");

        if (flavourSection) {

            flavourSection.scrollIntoView({
                behavior: "smooth"
            });

        }

    });

}


// ========================================
// EXPLORE FLAVOURS
// ========================================

const exploreButton =
    document.querySelector(".secondary-btn");

if (exploreButton) {

    exploreButton.addEventListener("click", function () {

        document.querySelector("#flavours")
            .scrollIntoView({
                behavior: "smooth"
            });

    });

}


// ========================================
// VIEW ALL FLAVOURS
// ========================================

const viewAllButton =
    document.querySelector("#viewAllFlavours");

const hiddenFlavours =
    document.querySelector("#hiddenFlavours");

if (viewAllButton && hiddenFlavours) {

    viewAllButton.addEventListener("click", function () {

        hiddenFlavours.classList.add("show");

        viewAllButton.textContent =
            "All Flavours Shown";

        viewAllButton.disabled = true;

    });

}


// ========================================
// ADD TO CART
// ========================================

const cartButtons =
    document.querySelectorAll(".cart-btn");

cartButtons.forEach(function (button) {

    button.addEventListener("click", function () {

        const product =
            button.getAttribute("data-product");

        const price =
            Number(button.getAttribute("data-price"));

        const image =
            button.getAttribute("data-image");


        const existingItem =
            cart.find(function (item) {

                return item.product === product;

            });


        if (existingItem) {

            existingItem.quantity++;

        } else {

            cart.push({

                product: product,
                price: price,
                image: image,
                quantity: 1

            });

        }


        updateCart();


        alert(
            product +
            " added to your cart! 🍫"
        );


        document.querySelector("#cart")
            .scrollIntoView({
                behavior: "smooth"
            });

    });

});


// ========================================
// UPDATE CART
// ========================================

function updateCart() {

    const cartItems =
        document.querySelector("#cartItems");

    const cartTotal =
        document.querySelector("#cartTotal");


    if (!cartItems || !cartTotal) {
        return;
    }


    if (cart.length === 0) {

        cartItems.innerHTML =
            '<p class="empty-cart">Your cart is empty 🍫</p>';

        cartTotal.textContent = "₹0";

        return;

    }


    cartItems.innerHTML = "";


    let total = 0;


    cart.forEach(function (item, index) {

        const itemTotal =
            item.price * item.quantity;

        total += itemTotal;


        const cartItem =
            document.createElement("div");

        cartItem.className =
            "cart-item";


        cartItem.innerHTML = `

            <img
                src="${item.image}"
                alt="${item.product}">

            <div class="cart-item-info">

                <h4>
                    ${item.product}
                </h4>

                <p>
                    ₹${item.price} × ${item.quantity}
                </p>

            </div>

            <strong>
                ₹${itemTotal}
            </strong>

            <button
                class="remove-item"
                data-index="${index}">

                Remove

            </button>

        `;


        cartItems.appendChild(cartItem);

    });


    cartTotal.textContent =
        "₹" + total;


    addRemoveEvents();

}


// ========================================
// REMOVE CART ITEM
// ========================================

function addRemoveEvents() {

    const removeButtons =
        document.querySelectorAll(".remove-item");


    removeButtons.forEach(function (button) {

        button.addEventListener("click", function () {

            const index =
                Number(
                    button.getAttribute("data-index")
                );


            cart.splice(index, 1);


            updateCart();

        });

    });

}


// ========================================
// CLEAR CART
// ========================================

const clearCartButton =
    document.querySelector("#clearCartBtn");

if (clearCartButton) {

    clearCartButton.addEventListener("click", function () {

        if (cart.length === 0) {

            alert(
                "Your cart is already empty! 🍫"
            );

            return;

        }


        cart = [];

        updateCart();


        alert(
            "Your cart has been cleared. 🍫"
        );

    });

}


// ========================================
// BUY NOW
// ========================================

const buyNowButton =
    document.querySelector("#buyNowBtn");

if (buyNowButton) {

    buyNowButton.addEventListener("click", function () {

        if (cart.length === 0) {

            alert(
                "Please add at least one product to your cart! 🍫"
            );

            return;

        }


        let total = 0;


        cart.forEach(function (item) {

            total +=
                item.price * item.quantity;

        });


        alert(
            "YOUR ORDER SUCCESSFUL! 🎉🍫\n\n" +
            "Total Amount: ₹" +
            total +
            "\n\n" +
            "Thank you for shopping with Jolly Calm! ❤️"
        );


        cart = [];

        updateCart();

    });

}


// ========================================
// CONTACT FORM
// ========================================

const contactForm =
    document.querySelector("#contactForm");

if (contactForm) {

    contactForm.addEventListener(
        "submit",
        function (event) {

            event.preventDefault();


            const name =
                document.querySelector("#name")
                    .value.trim();


            if (name === "") {

                alert(
                    "Please enter your name. 🍫"
                );

                return;

            }


            alert(
                "Thank you, " +
                name +
                "! 🍫\n\n" +
                "Your message has been received by Jolly Calm."
            );


            contactForm.reset();

        }
    );

}


// ========================================
// NAME VALIDATION
// ========================================

const nameInput =
    document.querySelector("#name");

if (nameInput) {

    nameInput.addEventListener(
        "input",
        function () {

            this.value =
                this.value.replace(
                    /[^A-Za-z ]/g,
                    ""
                );

        }
    );

}


// ========================================
// PHONE VALIDATION
// ========================================

const phoneInput =
    document.querySelector("#phone");

if (phoneInput) {

    phoneInput.addEventListener(
        "input",
        function () {

            this.value =
                this.value
                    .replace(/[^0-9]/g, "")
                    .slice(0, 10);

        }
    );

}


// ========================================
// NEWSLETTER
// ========================================

const newsletterForm =
    document.querySelector("#newsletterForm");

if (newsletterForm) {

    newsletterForm.addEventListener(
        "submit",
        function (event) {

            event.preventDefault();


            const email =
                document.querySelector(
                    "#newsletterEmail"
                ).value.trim();


            if (email === "") {

                alert(
                    "Please enter your email address. 🍫"
                );

                return;

            }


            alert(
                "Thank you! 🍫\n\n" +
                email +
                " has been subscribed to Jolly Calm."
            );


            newsletterForm.reset();

        }
    );

}


// ========================================
// NAVBAR SMOOTH SCROLL
// ========================================

const navLinks =
    document.querySelectorAll(
        ".navbar nav a"
    );


navLinks.forEach(function (link) {

    link.addEventListener(
        "click",
        function (event) {

            const targetId =
                link.getAttribute("href");


            if (
                targetId &&
                targetId.startsWith("#")
            ) {

                const target =
                    document.querySelector(
                        targetId
                    );


                if (target) {

                    event.preventDefault();


                    target.scrollIntoView({
                        behavior: "smooth"
                    });

                }

            }

        }
    );

});


// ========================================
// FOOTER LINKS
// ========================================

const footerLinks =
    document.querySelectorAll(
        ".footer-column a"
    );


footerLinks.forEach(function (link) {

    link.addEventListener(
        "click",
        function (event) {

            const targetId =
                link.getAttribute("href");


            if (
                targetId &&
                targetId.startsWith("#")
            ) {

                const target =
                    document.querySelector(
                        targetId
                    );


                if (target) {

                    event.preventDefault();


                    target.scrollIntoView({
                        behavior: "smooth"
                    });

                }

            }

        }
    );

});


// ========================================
// SOCIAL LINKS
// ========================================

const socialLinks =
    document.querySelectorAll(
        ".social-links a"
    );


socialLinks.forEach(function (link) {

    link.addEventListener(
        "click",
        function (event) {

            event.preventDefault();

            alert(
                "Jolly Calm social media page coming soon! 🍫❤️"
            );

        }
    );

});


// ========================================
// STORY BUTTON
// ========================================

const storyButton =
    document.querySelector(".story-btn");

if (storyButton) {

    storyButton.addEventListener(
        "click",
        function () {

            alert(
                "Jolly Calm was created to make every moment a little sweeter. 🍫❤️"
            );

        }
    );

}


// ========================================
// PAGE LOADED
// ========================================

document.addEventListener(
    "DOMContentLoaded",
    function () {

        updateCart();

        console.log(
            "Jolly Calm website loaded successfully! 🍫"
        );

    }
);