
// GET PRODUCT ID FROM URL
const urlParams = new URLSearchParams(window.location.search);
const productId = urlParams.get("id");

// FIND SELECTED SHOE
const product = shoes.find(shoe => shoe.id === productId);

// CHECK IF PRODUCT EXISTS
if (!product) {
    document.querySelector(".product-container").innerHTML =
        "<h2>Product not found!</h2>";
} else {

    // SELECT HTML ELEMENTS
    const mainImage = document.getElementById("main-product-image");
    const productName = document.getElementById("product-name");
    const productCategory = document.getElementById("product-category");
    const productPrice = document.getElementById("product-price");
    const oldPrice = document.getElementById("product-old-price");
    const productDescription = document.getElementById("product-description");

    const thumbnailContainer = document.getElementById("product-thumbnails");
    const colourContainer = document.getElementById("colour-options");
    const sizeContainer = document.getElementById("size-options");

    const quantity = document.getElementById("product-quantity");
    const totalPrice = document.getElementById("total-price");

    // FORMAT PRICE
    function formatPrice(price) {
        return "₹" + price.toLocaleString("en-IN");
    }

    // DISPLAY PRODUCT INFORMATION
    productName.textContent = product.name;
    productCategory.textContent = product.category;
    productDescription.textContent = product.description;

    if (product.price !== null) {
        productPrice.textContent = formatPrice(product.price);
        totalPrice.textContent = formatPrice(product.price);
    } else {
        productPrice.textContent = "Price coming soon";
        totalPrice.textContent = "Price coming soon";
    }

    // DISPLAY OLD PRICE
    if (product.oldPrice) {
        oldPrice.textContent = formatPrice(product.oldPrice);
    } else {
        oldPrice.style.display = "none";
    }

    // DISPLAY MAIN IMAGE
    mainImage.src = product.images[0];
    mainImage.alt = product.name;

    // DISPLAY PRODUCT THUMBNAILS
    product.images.forEach((image, index) => {

        const thumbnail = document.createElement("img");

        thumbnail.src = image;
        thumbnail.alt = product.name;
        thumbnail.classList.add("product-thumbnail");

        if (index === 0) {
            thumbnail.classList.add("active");
        }

        thumbnail.addEventListener("click", function () {

            mainImage.src = image;

            document.querySelectorAll(".product-thumbnail")
                .forEach(img => img.classList.remove("active"));

            thumbnail.classList.add("active");
        });

        thumbnailContainer.appendChild(thumbnail);
    });


    // DISPLAY SIZE OPTIONS
    let selectedSize = "";

    if (product.sizes) {

        product.sizes.forEach(size => {

            const sizeButton = document.createElement("button");

            sizeButton.textContent = "UK " + size;
            sizeButton.classList.add("size-option");

            sizeButton.addEventListener("click", function () {

                selectedSize = size;

                sizeContainer.querySelectorAll("button")
                    .forEach(btn => btn.classList.remove("selected"));

                sizeButton.classList.add("selected");
            });

            sizeContainer.appendChild(sizeButton);
        });
    }

    // UPDATE TOTAL PRICE
    function updateTotal() {

        if (product.price === null) {
            totalPrice.textContent = "Price coming soon";
            return;
        }

        const quantityValue = Number(quantity.value);

        totalPrice.textContent = formatPrice(
            product.price * quantityValue
        );
    }

    // DECREASE QUANTITY
    document.getElementById("decrease-quantity")
        .addEventListener("click", function () {

            if (Number(quantity.value) > 1) {
                quantity.value = Number(quantity.value) - 1;
                updateTotal();
            }
        });

    // INCREASE QUANTITY
    document.getElementById("increase-quantity")
        .addEventListener("click", function () {

            quantity.value = Number(quantity.value) + 1;
            updateTotal();
        });


// BUY NOW
document.querySelector(".buy-now-btn")
    .addEventListener("click", function () {

        // CHECK SIZE
        if (!selectedSize) {
            alert("Please select your shoe size.");
            return;
        }

        // CHECK PRICE
        if (product.price === null) {
            alert("Price is not available for this product.");
            return;
        }

        // GET QUANTITY
        const quantityValue = Number(quantity.value);

        // REDIRECT TO BUY NOW PAGE
        window.location.href =
            "BUY-NOW.HTML?id=" + product.id +
            "&size=" + selectedSize +
            "&quantity=" + quantityValue;

    });


// ADD TO CART
document.querySelector(".add-to-cart-btn")
    .addEventListener("click", function () {

        // CHECK SIZE
        if (!selectedSize) {
            alert("Please select your shoe size.");
            return;
        }

        // CHECK PRICE
        if (product.price === null) {
            alert("Price is not available for this product.");
            return;
        }

        // GET QUANTITY
        const quantityValue = Number(quantity.value);

        if (!Number.isInteger(quantityValue) || quantityValue < 1) {
            alert("Please select a valid quantity.");
            return;
        }

        // GET EXISTING CART
        const cart = JSON.parse(localStorage.getItem("noshCart")) || [];

        // CHECK EXISTING PRODUCT
        const existingItem = cart.find(function (item) {
            return item.id === product.id &&
                   item.type === "shoe" &&
                   item.size === selectedSize;
        });

        if (existingItem) {
            existingItem.quantity += quantityValue;
        } else {

            // CREATE CART ITEM
            const cartItem = {
                id: product.id,
                type: "shoe",
                name: product.name,
                category: product.category,
                price: Number(product.price),
                image: product.images[0],
                size: selectedSize,
                quantity: quantityValue
            };

            cart.push(cartItem);
        }

        // SAVE CART
        localStorage.setItem("noshCart", JSON.stringify(cart));

        alert("Product added to your cart successfully!");

    });

    

}
