
/* CLOTHING PRODUCT PAGE JAVASCRIPT */

// GET PRODUCT ID FROM URL
const urlParams = new URLSearchParams(window.location.search);
const productId = urlParams.get("id");

// FIND SELECTED CLOTHING PRODUCT
const clothingProduct = clothes.find(
    product => product.id === productId
);

// GET HTML ELEMENTS
const mainImage = document.getElementById("main-product-image");
const thumbnails = document.getElementById("product-thumbnails");

const productName = document.getElementById("product-name");
const productCategory = document.getElementById("product-category");
const productPrice = document.getElementById("product-price");
const productOldPrice = document.getElementById("product-old-price");
const productDescription = document.getElementById("product-description");

const sizeOptions = document.getElementById("size-options");

const decreaseButton = document.getElementById("decrease-quantity");
const increaseButton = document.getElementById("increase-quantity");
const quantityInput = document.getElementById("product-quantity");

const totalPrice = document.getElementById("total-price");
const buyNowButton = document.getElementById("buy-now-btn");

// PRODUCT VARIABLES
let selectedSize = "";
let quantity = 1;

// CHECK IF PRODUCT EXISTS
if (!clothingProduct) {

    document.querySelector(".clothing-product-container").innerHTML =
        "<h2>Product not found!</h2>";

} else {

    // DISPLAY PRODUCT INFORMATION

    productName.textContent = clothingProduct.name;
    productCategory.textContent = clothingProduct.category;

    productPrice.textContent =
        "₹" + Number(clothingProduct.price).toLocaleString("en-IN");

    productDescription.textContent = clothingProduct.description;

    // DISPLAY OLD PRICE IF AVAILABLE
    if (clothingProduct.oldPrice) {

        productOldPrice.textContent =
            "₹" + Number(clothingProduct.oldPrice).toLocaleString("en-IN");

    } else {

        productOldPrice.style.display = "none";

    }

    // PRODUCT IMAGES
    let productImages = clothingProduct.images;

    // SUPPORT A SINGLE IMAGE OR MULTIPLE IMAGES
    if (!Array.isArray(productImages)) {
        productImages = [productImages];
    }

    // DISPLAY MAIN IMAGE
    if (productImages.length > 0) {

        mainImage.src = productImages[0];
        mainImage.alt = clothingProduct.name;

    }

    // DISPLAY THUMBNAILS
    thumbnails.innerHTML = "";

    productImages.forEach((image, index) => {

        const thumbnail = document.createElement("img");

        thumbnail.src = image;
        thumbnail.alt = clothingProduct.name;

        if (index === 0) {
            thumbnail.classList.add("active");
        }

        thumbnail.addEventListener("click", function () {

            mainImage.src = image;

            document.querySelectorAll(
                ".clothing-product-thumbnails img"
            ).forEach(img => img.classList.remove("active"));

            thumbnail.classList.add("active");

        });

        thumbnails.appendChild(thumbnail);

    });


    // SIZE SELECTION
    const availableSizes = ["S", "M", "L", "XL", "XXL"];

    sizeOptions.innerHTML = "";

    availableSizes.forEach(size => {

        const sizeButton = document.createElement("button");

        sizeButton.type = "button";
        sizeButton.textContent = size;

        sizeButton.addEventListener("click", function () {

            selectedSize = size;

            document.querySelectorAll(
                ".clothing-size-options button"
            ).forEach(button => button.classList.remove("active"));

            sizeButton.classList.add("active");

        });

        sizeOptions.appendChild(sizeButton);

    });


    // UPDATE TOTAL PRICE
    function updateTotalPrice() {

        const total = Number(clothingProduct.price) * quantity;

        totalPrice.textContent =
            "₹" + total.toLocaleString("en-IN");

    }

    updateTotalPrice();


    // DECREASE QUANTITY
    decreaseButton.addEventListener("click", function () {

        if (quantity > 1) {

            quantity--;

            quantityInput.value = quantity;

            updateTotalPrice();

        }

    });


    // INCREASE QUANTITY
    increaseButton.addEventListener("click", function () {

        quantity++;

        quantityInput.value = quantity;

        updateTotalPrice();

    });


    // BUY NOW BUTTON
    buyNowButton.addEventListener("click", function () {

        if (selectedSize === "") {

            alert("Please select your size first!");

            return;

        }

        // SEND PRODUCT DETAILS TO BUY NOW PAGE
        window.location.href =
            "BUY-NOW.HTML?type=clothing" +
            "&id=" + encodeURIComponent(clothingProduct.id) +
            "&size=" + encodeURIComponent(selectedSize) +
            "&quantity=" + quantity;

    });

}
