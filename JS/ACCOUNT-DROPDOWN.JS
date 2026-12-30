
(function () {

    const accountButton = document.getElementById("account-button");
    const dropdownMenu = document.getElementById("account-dropdown-menu");
    const logoutButton = document.getElementById("logout-button");

    if (!accountButton || !dropdownMenu) {
        return;
    }

    // OPEN AND CLOSE DROPDOWN
    accountButton.addEventListener("click", function () {

        dropdownMenu.classList.toggle("show");

    });

    // CLOSE DROPDOWN WHEN CLICKING OUTSIDE
    document.addEventListener("click", function (event) {

        if (!event.target.closest(".account-dropdown")) {

            dropdownMenu.classList.remove("show");

        }

    });

    // LOGOUT
    if (logoutButton) {

        logoutButton.addEventListener("click", function () {

            localStorage.removeItem("noshLoggedIn");
            localStorage.removeItem("noshCurrentUser");

            window.location.href = "LOGIN.HTML";

        });

    }

})();

// MOBILE NAVIGATION
const mobileMenuButton = document.getElementById("mobile-menu-button");
const navbarMenu = document.querySelector(".navbar-menu");

if (mobileMenuButton && navbarMenu) {
    mobileMenuButton.addEventListener("click", () => {

        navbarMenu.classList.toggle("active");

        const isOpen = navbarMenu.classList.contains("active");

        mobileMenuButton.setAttribute("aria-expanded", isOpen);
    });
}