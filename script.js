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

document.getElementById("registerForm").addEventListener("submit", async function(event) {

event.preventDefault();

const name = document.getElementById("fullName").value.trim();
const email = document.getElementById("registerEmail").value.trim();
const password = document.getElementById("registerPassword").value;
const confirm = document.getElementById("confirmPassword").value;

if (password !== confirm) {
    alert("Your passwords do not match.");
    return;
}

try {
    const userCredential = await auth.createUserWithEmailAndPassword(email, password);

    await userCredential.user.updateProfile({
        displayName: name
    });
  
await userCredential.user.sendEmailVerification();
  
    alert("Your account has been created! Please check your email and click the verification link.");

    closeForms();

} catch (error) {
    alert(error.message);
}

});

// ========================================
// FINDORA COMPLETE LOGIN SYSTEM
// ========================================

document.getElementById("loginForm").addEventListener("submit", async function(event) {

    event.preventDefault();

    const email = document.getElementById("loginEmail").value.trim();
    const password = document.getElementById("loginPassword").value;

    const loginButton = this.querySelector('button[type="submit"]');

    try {

        if (loginButton) loginButton.disabled = true;

        // FIREBASE LOGIN
        const result = await auth.signInWithEmailAndPassword(
            email,
            password
        );

        const user = result.user;

        // CLOSE LOGIN FORM
        closeForms();

        // OPEN FINDORA PROFILE
        const profile = document.getElementById("profileSection");

        if (!profile) {
            throw new Error("FINDORA profile section was not found in HTML.");
        }

        profile.style.display = "block";
        profile.style.visibility = "visible";

        // DISPLAY USER INFORMATION
        document.getElementById("profileName").textContent =
            user.displayName || "FINDORA User";

        document.getElementById("profileEmail").textContent =
            user.email || "";

        document.getElementById("accountName").textContent =
            user.displayName || "FINDORA User";

        document.getElementById("accountEmail").textContent =
            user.email || "";

        // DISPLAY PROFILE IMAGE
        document.getElementById("profileImage").src =
            user.photoURL || "https://via.placeholder.com/120";

        alert("Welcome back to FINDORA! Login successful.");

        // SCROLL TO PROFILE
        profile.scrollIntoView({
            behavior: "smooth"
        });

    } catch (error) {

        alert("Login error: " + error.message);

    } finally {

        if (loginButton) loginButton.disabled = false;

    }

});


// FORGOT PASSWORD

document.getElementById("forgotForm").addEventListener("submit", async function(event) {

    event.preventDefault();

    const email = document.getElementById("forgotEmail").value.trim();

    try {
        await auth.sendPasswordResetEmail(email);

        alert("Password reset link sent! Check your email.");

        closeForms();

    } catch (error) {
        alert(error.message);
    }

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
// =====================================
// FINDORA PROFILE SYSTEM
// FIREBASE AUTHENTICATION ONLY
// =====================================

function displayFindoraProfile(user) {

    if (!user) return;

    document.getElementById("accountMenuBtn").style.display = "block";

    document.getElementById("profileName").textContent =
        user.displayName || "FINDORA User";

    document.getElementById("profileEmail").textContent =
        user.email || "";

    document.getElementById("accountName").textContent =
        user.displayName || "FINDORA User";

    document.getElementById("accountEmail").textContent =
        user.email || "";

    document.getElementById("profileImage").src =
        user.photoURL || "https://via.placeholder.com/120";
}


// AUTOMATIC PROFILE DISPLAY

auth.onAuthStateChanged(function(user) {

    if (user) {

        displayFindoraProfile(user);

    } else {

        document.getElementById("profileSection").style.display = "none";

    }

});

// EDIT PROFILE

document.getElementById("editProfileBtn")
.addEventListener("click", async function() {

    const user = auth.currentUser;

    if (!user) {
        alert("Please sign in first.");
        return;
    }

    const newName = prompt(
        "Enter your new full name:",
        user.displayName || ""
    );

    if (newName === null || newName.trim() === "") return;

    try {

        await user.updateProfile({
            displayName: newName.trim()
        });

        document.getElementById("profileName").textContent = newName.trim();
        document.getElementById("accountName").textContent = newName.trim();

        alert("Profile updated successfully!");

    } catch (error) {

        alert("Update failed: " + error.message);

    }

});


// ACCOUNT SETTINGS

document.getElementById("settingsBtn")
.addEventListener("click", function() {

    alert("FINDORA settings coming soon!");

});


// FINDORA SIGN OUT

console.log("FINDORA SIGN OUT CODE LOADED");
document.getElementById("signOutBtn")
.addEventListener("click", async function() {

    const confirmLogout = confirm("Are you sure you want to sign out?");

    if (!confirmLogout) return;

    try {

        await auth.signOut();

        closeFindoraProfile();

        document.getElementById("accountMenuBtn").style.display = "none";

        document.getElementById("signInNavBtn").style.display = "inline-block";

        document.getElementById("registerNavBtn").style.display = "inline-block";

        alert("You have signed out successfully!");

    } catch (error) {

        alert("Sign out failed: " + error.message);

    }

});

