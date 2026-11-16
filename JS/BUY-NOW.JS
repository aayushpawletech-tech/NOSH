
// GET DETAILS FROM URL
const urlParams = new URLSearchParams(window.location.search);

const productId = urlParams.get("id");
const selectedSize = urlParams.get("size");
const selectedQuantity = Number(urlParams.get("quantity"));

// FIND SELECTED SHOE
const product = shoes.find(shoe => shoe.id === productId);

// CHECK PRODUCT
if (!product || product.price === null || !selectedSize || selectedQuantity < 1) {

    document.querySelector(".checkout-container").innerHTML =
        "<h2>Product details not found!</h2>";

} else {

    // FORMAT PRICE
    function formatPrice(price) {
        return "₹" + price.toLocaleString("en-IN");
    }

    // CALCULATE TOTAL
    const total = product.price * selectedQuantity;

    // DISPLAY PRODUCT DETAILS
    document.getElementById("checkout-image").src = product.images[0];

    document.getElementById("checkout-image").alt = product.name;

    document.getElementById("checkout-name").textContent = product.name;

    document.getElementById("checkout-category").textContent = product.category;

    document.getElementById("checkout-size").textContent = "UK " + selectedSize;

    document.getElementById("checkout-quantity").textContent = selectedQuantity;

    document.getElementById("checkout-price").textContent =
        formatPrice(product.price);

    // DISPLAY ORDER SUMMARY
    document.getElementById("summary-price").textContent =
        formatPrice(product.price);

    document.getElementById("summary-quantity").textContent =
        selectedQuantity;

    document.getElementById("summary-total").textContent =
        formatPrice(total);

    // PLACE ORDER BUTTON
    document.getElementById("place-order-btn")
        .addEventListener("click", function () {

            window.location.href = "ORDER-SUCCESS.HTML";

        });

}
