
const cartItemsContainer = document.getElementById("cart-items-container");
const emptyCart = document.getElementById("empty-cart");

// FORMAT PRICE
function formatPrice(price) {
    return "₹" + Number(price).toLocaleString("en-IN");
}

// DISPLAY CART
function displayCart() {

    const cart = JSON.parse(localStorage.getItem("noshCart")) || [];

    cartItemsContainer.innerHTML = "";

    let totalItems = 0;
    let subtotal = 0;

    // CHECK EMPTY CART
    if (cart.length === 0) {
        emptyCart.hidden = false;
        cartItemsContainer.hidden = true;
    } else {
        emptyCart.hidden = true;
        cartItemsContainer.hidden = false;
    }

    // DISPLAY EACH PRODUCT
    cart.forEach(function (item, index) {

        totalItems += item.quantity;
        subtotal += item.price * item.quantity;

        const cartItem = document.createElement("div");
        cartItem.classList.add("cart-item");

        const imageContainer = document.createElement("div");
        imageContainer.classList.add("cart-item-image");

        const image = document.createElement("img");
        image.src = item.image;
        image.alt = item.name;

        imageContainer.appendChild(image);

        const details = document.createElement("div");
        details.classList.add("cart-item-details");

        const name = document.createElement("h3");
        name.textContent = item.name;

        const category = document.createElement("p");
        category.textContent = item.category;

        const size = document.createElement("p");
        size.textContent = "Size: " +
            (item.type === "shoe" ? "UK " : "") + item.size;

        const price = document.createElement("div");
        price.classList.add("cart-item-price");
        price.textContent = formatPrice(item.price);

        // QUANTITY CONTROLS
        const quantityContainer = document.createElement("div");
        quantityContainer.classList.add("cart-quantity");

        const decreaseButton = document.createElement("button");
        decreaseButton.textContent = "−";
        decreaseButton.type = "button";

        const quantityText = document.createElement("span");
        quantityText.textContent = item.quantity;

        const increaseButton = document.createElement("button");
        increaseButton.textContent = "+";
        increaseButton.type = "button";

        decreaseButton.addEventListener("click", function () {
            if (item.quantity > 1) {
                item.quantity--;
                saveCart(cart);
            }
        });

        increaseButton.addEventListener("click", function () {
            item.quantity++;
            saveCart(cart);
        });

        quantityContainer.append(
            decreaseButton,
            quantityText,
            increaseButton
        );

        // REMOVE BUTTON
        const removeButton = document.createElement("button");
        removeButton.classList.add("remove-cart-item");
        removeButton.textContent = "REMOVE";
        removeButton.type = "button";

        removeButton.addEventListener("click", function () {
            cart.splice(index, 1);
            saveCart(cart);
        });

        details.append(
            name,
            category,
            size,
            price,
            quantityContainer,
            removeButton
        );

        cartItem.append(imageContainer, details);

        cartItemsContainer.appendChild(cartItem);

    });

    // UPDATE CART SUMMARY
    document.getElementById("cart-item-count").textContent =
        totalItems + (totalItems === 1 ? " ITEM" : " ITEMS");

    document.getElementById("cart-summary-count").textContent =
        totalItems;

    document.getElementById("cart-subtotal").textContent =
        formatPrice(subtotal);

    document.getElementById("cart-total").textContent =
        formatPrice(subtotal);
}


// SAVE CART AND REFRESH DISPLAY
function saveCart(cart) {
    localStorage.setItem("noshCart", JSON.stringify(cart));
    displayCart();
}


// INITIAL DISPLAY
displayCart();


// CHECKOUT BUTTON
document.getElementById("checkout-btn")
    .addEventListener("click", function () {

        const cart = JSON.parse(localStorage.getItem("noshCart")) || [];

        if (cart.length === 0) {
            alert("Your cart is empty.");
            return;
        }

        window.location.href = "BUY-NOW.HTML?source=cart";

    });
