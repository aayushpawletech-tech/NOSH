
(function () {

    // CHECK CUSTOMER LOGIN
    if (localStorage.getItem("noshLoggedIn") !== "true") {

        sessionStorage.setItem(
            "noshRedirect",
            window.location.href
        );

        window.location.replace("LOGIN.HTML");
        return;
    }

    // GET CURRENT CUSTOMER
    const currentUser = JSON.parse(
        localStorage.getItem("noshCurrentUser")
    );

    if (!currentUser || !currentUser.email) {
        localStorage.removeItem("noshLoggedIn");
        window.location.replace("LOGIN.HTML");
        return;
    }

    // CUSTOMER-SPECIFIC ADDRESS STORAGE KEY
    const addressKey = "noshAddress_" + currentUser.email;

    
    // GET CHECKOUT DETAILS FROM URL
    const urlParams = new URLSearchParams(window.location.search);

    const isCartCheckout = urlParams.get("source") === "cart";

    // FORMAT PRICE
    function formatPrice(price) {
        return "₹" + Number(price).toLocaleString("en-IN");
    }

    // STORE CHECKOUT PRODUCTS
    let checkoutItems = [];

    // CHECKOUT FROM CART
    if (isCartCheckout) {

        const cart = JSON.parse(
            localStorage.getItem("noshCart")
        ) || [];

        if (cart.length === 0) {
            alert("Your cart is empty.");
            window.location.replace("CART.HTML");
            return;
        }

        checkoutItems = cart;

    } else {

        // CHECKOUT FROM BUY NOW
        const productId = urlParams.get("id");
        const selectedSize = urlParams.get("size");
        const selectedQuantity = Number(urlParams.get("quantity"));
        const productType = urlParams.get("type");

        // FIND SELECTED PRODUCT
        let product;

        if (productType === "clothing") {
            product = clothes.find(item => item.id === productId);
        } else {
            product = shoes.find(item => item.id === productId);
        }

        // VALIDATE PRODUCT
        if (
            !product ||
            product.price === null ||
            !selectedSize ||
            !Number.isInteger(selectedQuantity) ||
            selectedQuantity < 1
        ) {
            document.getElementById("checkout-items-container").textContent =
                "Product details not found!";
            return;
        }

        // CREATE CHECKOUT ITEM
        checkoutItems.push({
            id: product.id,
            type: productType === "clothing" ? "clothing" : "shoe",
            name: product.name,
            category: product.category,
            price: Number(product.price),
            image: product.images[0],
            size: selectedSize,
            quantity: selectedQuantity
        });

    }


    // VALIDATE CHECKOUT ITEMS
    const validCheckout = checkoutItems.every(function (item) {

        return item.name &&
               item.image &&
               item.size &&
               Number.isFinite(Number(item.price)) &&
               Number(item.price) > 0 &&
               Number.isInteger(Number(item.quantity)) &&
               Number(item.quantity) > 0;

    });

    if (!validCheckout) {
        document.getElementById("checkout-items-container").textContent =
            "Some product details are invalid. Please check your cart.";
        return;
    }


    // DISPLAY CHECKOUT PRODUCTS
    const checkoutContainer = document.getElementById(
        "checkout-items-container"
    );

    let subtotal = 0;
    let totalQuantity = 0;

    checkoutItems.forEach(function (item) {

        subtotal += Number(item.price) * Number(item.quantity);
        totalQuantity += Number(item.quantity);

        const itemContainer = document.createElement("div");
        itemContainer.classList.add("checkout-cart-item");

        // PRODUCT IMAGE
        const imageContainer = document.createElement("div");
        imageContainer.classList.add("checkout-cart-image");

        const image = document.createElement("img");
        image.src = item.image;
        image.alt = item.name;

        imageContainer.appendChild(image);

        // PRODUCT INFORMATION
        const info = document.createElement("div");
        info.classList.add("checkout-cart-info");

        const name = document.createElement("h3");
        name.textContent = item.name;

        const category = document.createElement("p");
        category.textContent = item.category;

        const size = document.createElement("p");
        size.textContent = "Size: " +
            (item.type === "shoe" ? "UK " : "") + item.size;

        const quantity = document.createElement("p");
        quantity.textContent = "Quantity: " + item.quantity;

        const price = document.createElement("p");
        price.classList.add("checkout-cart-price");
        price.textContent = formatPrice(item.price * item.quantity);

        info.append(name, category, size, quantity, price);

        itemContainer.append(imageContainer, info);

        checkoutContainer.appendChild(itemContainer);

    });


    // UPDATE ORDER SUMMARY
    document.getElementById("summary-price").textContent =
        formatPrice(subtotal);

    document.getElementById("summary-quantity").textContent =
        totalQuantity;

    document.getElementById("summary-total").textContent =
        formatPrice(subtotal);



    // =================================
    // DELIVERY ADDRESS FUNCTIONALITY
    // =================================

    const addressForm = document.getElementById("delivery-address-form");

    const addressFormContainer = document.getElementById(
        "address-form-container"
    );

    const savedAddressContainer = document.getElementById(
        "saved-address-container"
    );

    const savedAddressDetails = document.getElementById(
        "saved-address-details"
    );

    const editAddressButton = document.getElementById("edit-address-btn");


    // DISPLAY SAVED ADDRESS
    function displayAddress(address) {

        savedAddressDetails.innerHTML = "";

        const addressLines = [
            address.fullname,
            address.mobile,
            address.street,
            address.city + ", " + address.state,
            "PIN Code: " + address.pincode
        ];

        addressLines.forEach(function (line) {

            const paragraph = document.createElement("p");

            paragraph.textContent = line;

            savedAddressDetails.appendChild(paragraph);

        });

        addressFormContainer.hidden = true;
        savedAddressContainer.hidden = false;
    }


    // LOAD CUSTOMER ADDRESS
    let savedAddress = JSON.parse(
        localStorage.getItem(addressKey)
    );

    if (savedAddress) {
        displayAddress(savedAddress);
    }


    // SAVE ADDRESS
    addressForm.addEventListener("submit", function (event) {

        event.preventDefault();

        // GET ADDRESS DETAILS
        const fullname = document.getElementById("address-name").value.trim();

        const mobile = document.getElementById("address-mobile").value.trim();

        const street = document.getElementById("address-street").value.trim();

        const city = document.getElementById("address-city").value.trim();

        const state = document.getElementById("address-state").value.trim();

        const pincode = document.getElementById("address-pincode").value.trim();


        // VALIDATE MOBILE NUMBER
        if (!/^[0-9]{10}$/.test(mobile)) {
            alert("Please enter a valid 10-digit mobile number.");
            return;
        }

        // VALIDATE PIN CODE
        if (!/^[0-9]{6}$/.test(pincode)) {
            alert("Please enter a valid 6-digit PIN code.");
            return;
        }


        // CREATE ADDRESS OBJECT
        savedAddress = {
            fullname: fullname,
            mobile: mobile,
            street: street,
            city: city,
            state: state,
            pincode: pincode
        };


        // SAVE ADDRESS FOR CURRENT CUSTOMER
        localStorage.setItem(
            addressKey,
            JSON.stringify(savedAddress)
        );

        // DISPLAY SAVED ADDRESS
        displayAddress(savedAddress);

        alert("Delivery address saved successfully!");

    });


    // EDIT SAVED ADDRESS
    editAddressButton.addEventListener("click", function () {

        if (!savedAddress) {
            return;
        }

        document.getElementById("address-name").value =
            savedAddress.fullname;

        document.getElementById("address-mobile").value =
            savedAddress.mobile;

        document.getElementById("address-street").value =
            savedAddress.street;

        document.getElementById("address-city").value =
            savedAddress.city;

        document.getElementById("address-state").value =
            savedAddress.state;

        document.getElementById("address-pincode").value =
            savedAddress.pincode;

        savedAddressContainer.hidden = true;
        addressFormContainer.hidden = false;

    });


   // =================================
// PLACE ORDER
// =================================

document.getElementById("place-order-btn")
    .addEventListener("click", function () {

        // CHECK SAVED ADDRESS
        const address = JSON.parse(
            localStorage.getItem(addressKey)
        );

        if (!address) {
            alert("Please save your delivery address before placing your order.");
            return;
        }

        // VALIDATE SAVED ADDRESS
        if (
            !address.fullname ||
            !address.street ||
            !address.city ||
            !address.state ||
            !/^[0-9]{10}$/.test(address.mobile) ||
            !/^[0-9]{6}$/.test(address.pincode)
        ) {
            alert("Please enter a valid delivery address.");
            return;
        }

        // CHECK PAYMENT METHOD
        const selectedPayment = document.querySelector(
            'input[name="payment-method"]:checked'
        );

        if (!selectedPayment) {
            alert("Please select a payment method.");
            return;
        }

        // CREATE ORDER ID
        const orderId = "NOSH" + Date.now();

        // CALCULATE ORDER TOTAL
        const orderTotal = checkoutItems.reduce(function (total, item) {
            return total + (Number(item.price) * Number(item.quantity));
        }, 0);

        // CREATE ORDER OBJECT
        const newOrder = {

            orderId: orderId,

            customerEmail: currentUser.email,

            items: checkoutItems.map(function (item) {
                return {
                    id: item.id,
                    type: item.type,
                    name: item.name,
                    category: item.category,
                    image: item.image,
                    price: Number(item.price),
                    size: item.size,
                    quantity: Number(item.quantity)
                };
            }),

            address: { ...address },

            paymentMethod: selectedPayment.value,

            paymentStatus:
                selectedPayment.value === "COD"
                    ? "Pay on Delivery"
                    : "Payment Pending",

            subtotal: orderTotal,

            total: orderTotal,

            orderDate: new Date().toISOString(),

            estimatedDelivery: new Date(
                Date.now() + 5 * 24 * 60 * 60 * 1000
            ).toISOString(),

            status: "ORDER PLACED",

            tracking: [
                {
                    status: "ORDER PLACED",
                    date: new Date().toISOString(),
                    completed: true
                },
                {
                    status: "ORDER CONFIRMED",
                    date: null,
                    completed: false
                },
                {
                    status: "PROCESSING",
                    date: null,
                    completed: false
                },
                {
                    status: "SHIPPED",
                    date: null,
                    completed: false
                },
                {
                    status: "OUT FOR DELIVERY",
                    date: null,
                    completed: false
                },
                {
                    status: "DELIVERED",
                    date: null,
                    completed: false
                }
            ],

            cancellationReason: null

        };

        // GET CUSTOMER ORDERS
        const ordersKey = "noshOrders_" + currentUser.email;

        const customerOrders = JSON.parse(
            localStorage.getItem(ordersKey)
        ) || [];

        // SAVE NEW ORDER
        customerOrders.unshift(newOrder);

        localStorage.setItem(
            ordersKey,
            JSON.stringify(customerOrders)
        );

        // CLEAR CART ONLY AFTER SUCCESSFUL SAVE
        if (isCartCheckout) {
            localStorage.removeItem("noshCart");
        }

        // CONTINUE TO ORDER SUCCESS
        window.location.href = "ODER-SUCESS.HTML";

    });
})();