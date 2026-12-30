
const loginForm = document.getElementById("login-form");

loginForm.addEventListener("submit", function (event) {

    event.preventDefault();

    // GET LOGIN DETAILS
    const email = document.getElementById("email").value.trim().toLowerCase();
    const password = document.getElementById("password").value;

    // GET REGISTERED USERS
    const users = JSON.parse(localStorage.getItem("noshUsers")) || [];

    // FIND CUSTOMER ACCOUNT
    const currentUser = users.find(function (user) {
        return user.email === email && user.password === password;
    });

    // CHECK LOGIN DETAILS
    if (!currentUser) {
        alert("Invalid email or password. Please try again.");
        return;
    }

    // SAVE LOGIN SESSION
    localStorage.setItem("noshLoggedIn", "true");

    localStorage.setItem("noshCurrentUser", JSON.stringify({
        fullname: currentUser.fullname,
        email: currentUser.email
    }));

    alert("Login successful! Welcome to NOSH.");

    // REDIRECT CUSTOMER
    const redirectPage = sessionStorage.getItem("noshRedirect");

    if (redirectPage) {
        sessionStorage.removeItem("noshRedirect");
        window.location.href = redirectPage;
    } else {
        window.location.href = "INDEX.HTML";
    }

});
