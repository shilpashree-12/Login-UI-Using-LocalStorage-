// ⚠ FRONTEND ONLY AUTHENTICATION (NOT SECURE FOR REAL APPS)

// Registration
const registerForm = document.getElementById("registerForm");

if (registerForm) {
    registerForm.addEventListener("submit", function (e) {
        e.preventDefault();

        const email = document.getElementById("registerEmail").value;
        const password = document.getElementById("registerPassword").value;

        localStorage.setItem("userEmail", email);
        localStorage.setItem("userPassword", password);

        document.getElementById("registerMessage").innerText = "Registration Successful!";
    });
}

// Login
const loginForm = document.getElementById("loginForm");

if (loginForm) {
    loginForm.addEventListener("submit", function (e) {
        e.preventDefault();

        const email = document.getElementById("loginEmail").value;
        const password = document.getElementById("loginPassword").value;

        const storedEmail = localStorage.getItem("userEmail");
        const storedPassword = localStorage.getItem("userPassword");

        if (email === storedEmail && password === storedPassword) {
            sessionStorage.setItem("isLoggedIn", "true");
            window.location.href = "dashboard.html";
        } else {
            document.getElementById("loginMessage").innerText = "Invalid Credentials!";
        }
    });
}

// Protect Dashboard
if (window.location.pathname.includes("dashboard.html")) {
    const isLoggedIn = sessionStorage.getItem("isLoggedIn");

    if (!isLoggedIn) {
        window.location.href = "index.html";
    }
}

// Logout
function logout() {
    sessionStorage.removeItem("isLoggedIn");
    window.location.href = "index.html";
}
