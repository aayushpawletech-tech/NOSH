
const signupForm = document.getElementById("signup-form");

signupForm.addEventListener("submit", function (event) {

    event.preventDefault();

    // GET FORM VALUES
    const fullname = document.getElementById("fullname").value.trim();
    const email = document.getElementById("email").value.trim().toLowerCase();
    const password = document.getElementById("password").value;
    const confirmPassword = document.getElementById("confirm-password").value;

    // CHECK PASSWORD MATCH
    if (password !== confirmPassword) {
        alert("Passwords do not match!");
        return;
    }

    // GET EXISTING ACCOUNTS
    const users = JSON.parse(localStorage.getItem("noshUsers")) || [];

    // CHECK EXISTING EMAIL
    const existingUser = users.find(user => user.email === email);

    if (existingUser) {
        alert("This email is already registered. Please login.");
        return;
    }

    // CREATE NEW ACCOUNT
    const newUser = {
        fullname: fullname,
        email: email,
        password: password
    };

    // SAVE ACCOUNT
    users.push(newUser);

    localStorage.setItem("noshUsers", JSON.stringify(users));

    // SUCCESS
    alert("Account created successfully! Please login.");

    window.location.href = "LOGIN.HTML";

});
