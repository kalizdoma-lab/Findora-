// FINDORA FIREBASE CONNECTION

const firebaseConfig = {
    apiKey: "AIzaSyDGqUqYj-wdcz8OsiAszw67RhnMqSdDZs4",
    authDomain: "findora-9e2dd.firebaseapp.com",
    projectId: "findora-9e2dd",
    storageBucket: "findora-9e2dd.firebasestorage.app",
    messagingSenderId: "79303140830",
    appId: "1:79303140830:web:e2f81bb77cebad456e694f"
};

firebase.initializeApp(firebaseConfig);

const auth = firebase.auth();
// FINDORA FORM MANAGEMENT

function closeForms() {
    document.querySelectorAll(".modal").forEach(modal => {
        modal.style.display = "none";
    });
}

function showForm(type) {
    closeForms();

    const modal = document.getElementById(type + "Modal");

    if (modal) {
        modal.style.display = "flex";
    }
}


// SEARCH FUNCTION

function searchWeb() {

    const query = document.getElementById("searchInput").value.trim();

    if (!query) {
        alert("Please enter something to search.");
        return;
    }

    const url = "https://www.google.com/search?q=" +
        encodeURIComponent(query);

    window.open(url, "_blank");
}


// REGISTRATION FORM

document.getElementById("registerForm").addEventListener("submit", function(event) {

    event.preventDefault();

    const name = document.getElementById("fullName").value.trim();

    const email = document.getElementById("registerEmail").value.trim();

    const password = document.getElementById("registerPassword").value;

    const confirm = document.getElementById("confirmPassword").value;

    if (password !== confirm) {
        alert("Your passwords do not match.");
        return;
    }

    alert("Registration interface is working! Connect Firebase to create your real account.");

    closeForms();

});


// LOGIN FORM

document.getElementById("loginForm").addEventListener("submit", function(event) {

    event.preventDefault();

    alert("Login interface is working! Firebase authentication is needed for real sign-in.");

});


// FORGOT PASSWORD

document.getElementById("forgotForm").addEventListener("submit", function(event) {

    event.preventDefault();

    alert("Password reset interface is ready. Connect Firebase to send real reset emails.");

});


// CLOSE MODAL WHEN CLICKING OUTSIDE

document.querySelectorAll(".modal").forEach(modal => {

    modal.addEventListener("click", function(event) {

        if (event.target === modal) {
            closeForms();
        }

    });

});
const emailInput = document.getElementById("email");

emailInput.addEventListener("input", function () {
    const email = emailInput.value.trim();

    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (email === "") {
        emailInput.style.border = "2px solid #ccc";
    } 
    else if (emailPattern.test(email)) {
        emailInput.style.border = "2px solid green";
    } 
    else {
        emailInput.style.border = "2px solid red";
    }
});// FINDORA EMAIL VALIDATION

const emailFields = ["registerEmail", "loginEmail", "forgotEmail"];

emailFields.forEach(function(id) {

    const emailInput = document.getElementById(id);

    if (emailInput) {

        emailInput.addEventListener("input", function() {

            const email = emailInput.value.trim();

            const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

            if (email === "") {
                emailInput.style.border = "2px solid #ccc";
            }
            else if (emailPattern.test(email)) {
                emailInput.style.border = "2px solid green";
            }
            else {
                emailInput.style.border = "2px solid red";
            }

        });

    }

});
// FINDORA REGISTRATION EMAIL VALIDATION

function setupEmailValidation() {

    const email = document.getElementById("registerEmail");

    if (!email) {
        console.log("Registration email field not found");
        return;
    }

    email.addEventListener("input", function () {

        const value = email.value.trim();

        const pattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

        if (value === "") {
            email.style.border = "2px solid #ccc";
        } 
        else if (pattern.test(value)) {
            email.style.border = "2px solid green";
        } 
        else {
            email.style.border = "2px solid red";
        }

    });
}

if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", setupEmailValidation);
} else {
    setupEmailValidation();
}

