
(function () {

    // =================================
    // CHECK CUSTOMER LOGIN
    // =================================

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


    // CUSTOMER ORDER STORAGE KEY
    const ordersKey = "noshOrders_" + currentUser.email;


    // =================================
    // GET HTML ELEMENTS
    // =================================

    const ordersContainer = document.getElementById(
        "orders-container"
    );

    const emptyOrders = document.getElementById(
        "empty-orders"
    );

    const ordersCount = document.getElementById(
        "orders-count"
    );

    const cancelModal = document.getElementById(
        "cancel-modal"
    );

    const cancelReasonStep = document.getElementById(
        "cancel-reason-step"
    );

    const cancelConfirmStep = document.getElementById(
        "cancel-confirm-step"
    );

    const cancelCloseButton = document.getElementById(
        "cancel-close-btn"
    );

    const cancelContinueButton = document.getElementById(
        "cancel-continue-btn"
    );

    const cancelBackButton = document.getElementById(
        "cancel-back-btn"
    );

    const confirmCancelButton = document.getElementById(
        "confirm-cancel-btn"
    );


    // =================================
    // TRACKING STAGES
    // =================================

    const trackingStages = [
        "ORDER PLACED",
        "ORDER CONFIRMED",
        "PROCESSING",
        "SHIPPED",
        "OUT FOR DELIVERY",
        "DELIVERED"
    ];


    // =================================
    // FORMAT FUNCTIONS
    // =================================

    function formatPrice(price) {

        return "₹" + Number(price).toLocaleString("en-IN");

    }


    function formatDate(date) {

        if (!date) {
            return "Not available";
        }

        return new Date(date).toLocaleDateString("en-IN", {
            day: "2-digit",
            month: "short",
            year: "numeric"
        });

    }


    function createElement(tag, className, text) {

        const element = document.createElement(tag);

        if (className) {
            element.className = className;
        }

        if (text !== undefined) {
            element.textContent = text;
        }

        return element;

    }


    // =================================
    // GET CUSTOMER ORDERS
    // =================================

    function getOrders() {

        return JSON.parse(
            localStorage.getItem(ordersKey)
        ) || [];

    }


    // =================================
    // DISPLAY ORDERS
    // =================================

    function displayOrders() {

        const orders = getOrders();

        ordersContainer.innerHTML = "";

        ordersCount.textContent =
            orders.length + (orders.length === 1 ? " ORDER" : " ORDERS");


        // CHECK EMPTY ORDERS
        if (orders.length === 0) {

            emptyOrders.hidden = false;
            ordersContainer.hidden = true;

            return;
        }

        emptyOrders.hidden = true;
        ordersContainer.hidden = false;


        // DISPLAY EACH ORDER
        orders.forEach(function (order) {

            const orderCard = createElement(
                "div",
                "order-card"
            );


            // =================================
            // ORDER HEADER
            // =================================

            const header = createElement(
                "div",
                "order-card-header"
            );

            const headerDetails = createElement("div");

            const orderId = createElement(
                "h3",
                "",
                "ORDER ID: " + order.orderId
            );

            const orderDate = createElement(
                "p",
                "",
                "Placed on: " + formatDate(order.orderDate)
            );

            headerDetails.append(orderId, orderDate);

            const status = createElement(
                "span",
                "order-status",
                order.status
            );

            header.append(headerDetails, status);


            // =================================
            // PRODUCT DETAILS
            // =================================

            const productsContainer = createElement(
                "div",
                "order-products"
            );

            order.items.forEach(function (item) {

                const product = createElement(
                    "div",
                    "order-product"
                );


                // PRODUCT IMAGE
                const imageContainer = createElement(
                    "div",
                    "order-product-image"
                );

                const image = createElement("img");

                image.src = item.image;
                image.alt = item.name;

                imageContainer.appendChild(image);


                // PRODUCT INFORMATION
                const details = createElement(
                    "div",
                    "order-product-details"
                );

                const name = createElement(
                    "h3",
                    "",
                    item.name
                );

                const category = createElement(
                    "p",
                    "",
                    item.category || ""
                );

                const size = createElement(
                    "p",
                    "",
                    "Size: " +
                    (item.type === "shoe" ? "UK " : "") +
                    item.size
                );

                const quantity = createElement(
                    "p",
                    "",
                    "Quantity: " + item.quantity
                );

                const price = createElement(
                    "div",
                    "order-product-price",
                    formatPrice(item.price * item.quantity)
                );

                details.append(
                    name,
                    category,
                    size,
                    quantity,
                    price
                );

                product.append(imageContainer, details);

                productsContainer.appendChild(product);

            });


            // =================================
            // ORDER INFORMATION
            // =================================

            const information = createElement(
                "div",
                "order-information"
            );


            // DELIVERY ADDRESS
            const addressBox = createElement("div");

            const addressHeading = createElement(
                "h4",
                "",
                "DELIVERY ADDRESS"
            );

            const address = order.address || {};

            const addressDetails = createElement("p");

            addressDetails.textContent = [
                address.fullname,
                address.mobile,
                address.street,
                address.city + ", " + address.state,
                "PIN Code: " + address.pincode
            ].join("\n");

            addressDetails.style.whiteSpace = "pre-line";

            addressBox.append(
                addressHeading,
                addressDetails
            );


            // PAYMENT INFORMATION
            const paymentBox = createElement("div");

            const paymentHeading = createElement(
                "h4",
                "",
                "PAYMENT INFORMATION"
            );

            const paymentDetails = createElement("p");

            paymentDetails.textContent =
                "Method: " + order.paymentMethod + "\n" +
                "Status: " + order.paymentStatus;

            paymentDetails.style.whiteSpace = "pre-line";

            paymentBox.append(
                paymentHeading,
                paymentDetails
            );

            information.append(addressBox, paymentBox);


            // =================================
            // ORDER TOTAL
            // =================================

            const totalContainer = createElement(
                "div",
                "order-total"
            );

            const totalLabel = createElement(
                "span",
                "",
                "TOTAL AMOUNT"
            );

            const totalAmount = createElement(
                "h3",
                "",
                formatPrice(order.total)
            );

            totalContainer.append(
                totalLabel,
                totalAmount
            );


            // =================================
            // TRACKING SECTION
            // =================================

            const trackingContainer = createElement(
                "div",
                "order-tracking"
            );

            const trackingHeading = createElement(
                "h3",
                "",
                "ORDER TRACKING"
            );

            const timeline = createElement(
                "div",
                "tracking-timeline"
            );


            const tracking = Array.isArray(order.tracking)
                ? order.tracking
                : [];


            trackingStages.forEach(function (stage) {

                const trackingStep = createElement(
                    "div",
                    "tracking-step"
                );

                const trackingData = tracking.find(function (item) {
                    return item.status === stage;
                });

                const completed = trackingData
                    ? trackingData.completed
                    : false;

                if (completed) {
                    trackingStep.classList.add("completed");
                }

                const dot = createElement(
                    "div",
                    "tracking-dot"
                );

                const stageName = createElement(
                    "p",
                    "",
                    stage
                );

                trackingStep.append(dot, stageName);

                if (completed && trackingData.date) {

                    const stageDate = createElement(
                        "p",
                        "",
                        formatDate(trackingData.date)
                    );

                    trackingStep.appendChild(stageDate);

                }

                timeline.appendChild(trackingStep);

            });


            trackingContainer.append(
                trackingHeading,
                timeline
            );


            // =================================
            // DELIVERY ESTIMATE
            // =================================

            const deliveryEstimate = createElement(
                "p",
                "",
                "Estimated Delivery: " +
                formatDate(order.estimatedDelivery)
            );

            deliveryEstimate.style.padding = "0 20px 20px";
            deliveryEstimate.style.fontSize = "13px";
            deliveryEstimate.style.color = "#777";


            // =================================
            // CANCELLATION INFORMATION
            // =================================

            if (order.status === "CANCELLED") {

                const cancellationInfo = createElement(
                    "p",
                    "",
                    "Cancellation Reason: " +
                    (order.cancellationReason || "Not provided")
                );

                cancellationInfo.style.padding = "15px 20px";
                cancellationInfo.style.fontSize = "13px";

                orderCard.appendChild(cancellationInfo);

            }


            // =================================
            // CANCEL ORDER BUTTON
            // =================================

            const actions = createElement(
                "div",
                "order-actions"
            );

            const cancelButton = createElement(
                "button",
                "cancel-order-btn",
                "CANCEL ORDER"
            );

            cancelButton.type = "button";

            // ALLOW CANCELLATION ONLY BEFORE SHIPPING
            const cancellationAllowed = [
                "ORDER PLACED",
                "ORDER CONFIRMED",
                "PROCESSING"
            ];

            if (cancellationAllowed.includes(order.status)) {

                cancelButton.addEventListener("click", function () {

                    openCancelModal(order.orderId);

                });

            } else {

                cancelButton.disabled = true;

                cancelButton.textContent =
                    order.status === "CANCELLED"
                        ? "ORDER CANCELLED"
                        : "CANCELLATION UNAVAILABLE";

            }

            actions.appendChild(cancelButton);


            // =================================
            // ADD EVERYTHING TO ORDER CARD
            // =================================

            orderCard.append(
                header,
                productsContainer,
                information,
                totalContainer,
                trackingContainer,
                deliveryEstimate,
                actions
            );

            ordersContainer.appendChild(orderCard);

        });

    }


    // =================================
    // CANCELLATION MODAL
    // =================================

    let selectedOrderId = null;


    function openCancelModal(orderId) {

        selectedOrderId = orderId;

        cancelReasonStep.hidden = false;
        cancelConfirmStep.hidden = true;

        document.querySelectorAll(
            'input[name="cancel-reason"]'
        ).forEach(function (radio) {

            radio.checked = false;

        });

        cancelModal.hidden = false;

    }


    // CLOSE MODAL
    function closeCancelModal() {

        cancelModal.hidden = true;

        selectedOrderId = null;

    }


    cancelCloseButton.addEventListener(
        "click",
        closeCancelModal
    );


    // CONTINUE TO CONFIRMATION
    cancelContinueButton.addEventListener(
        "click",
        function () {

            const selectedReason = document.querySelector(
                'input[name="cancel-reason"]:checked'
            );

            if (!selectedReason) {

                alert("Please select a cancellation reason.");

                return;
            }

            cancelReasonStep.hidden = true;
            cancelConfirmStep.hidden = false;

        }
    );


    // GO BACK TO REASON SELECTION
    cancelBackButton.addEventListener(
        "click",
        function () {

            cancelConfirmStep.hidden = true;
            cancelReasonStep.hidden = false;

        }
    );


    // =================================
    // CONFIRM ORDER CANCELLATION
    // =================================

    confirmCancelButton.addEventListener(
        "click",
        function () {

            const selectedReason = document.querySelector(
                'input[name="cancel-reason"]:checked'
            );

            if (!selectedReason || !selectedOrderId) {
                return;
            }


            // GET LATEST CUSTOMER ORDERS
            const orders = getOrders();

            const orderIndex = orders.findIndex(function (order) {

                return order.orderId === selectedOrderId;

            });


            if (orderIndex === -1) {

                alert("Order not found.");

                closeCancelModal();

                return;
            }


            const order = orders[orderIndex];


            // CHECK CANCELLATION ELIGIBILITY AGAIN
            const cancellationAllowed = [
                "ORDER PLACED",
                "ORDER CONFIRMED",
                "PROCESSING"
            ];

            if (!cancellationAllowed.includes(order.status)) {

                alert("This order can no longer be cancelled.");

                closeCancelModal();

                return;
            }


            // UPDATE ORDER STATUS
            order.status = "CANCELLED";

            order.cancellationReason = selectedReason.value;

            order.cancellationDate = new Date().toISOString();


            // SAVE UPDATED ORDERS
            localStorage.setItem(
                ordersKey,
                JSON.stringify(orders)
            );


            // CLOSE MODAL
            closeCancelModal();


            // REFRESH ORDERS DISPLAY
            displayOrders();


            alert("Your order has been cancelled successfully.");

        }
    );


    // CLOSE MODAL WHEN CLICKING OUTSIDE
    cancelModal.addEventListener("click", function (event) {

        if (event.target === cancelModal) {
            closeCancelModal();
        }

    });


    // =================================
    // INITIAL DISPLAY
    // =================================

    displayOrders();


})();
