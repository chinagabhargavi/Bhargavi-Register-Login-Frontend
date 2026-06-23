const API = "http://localhost:5000/api";

async function register() {
    const fullName = document.getElementById("fullName").value;
    const email = document.getElementById("email").value;
    const mobile = document.getElementById("mobile").value;
    const password = document.getElementById("password").value;

    const msg = document.getElementById("msg");

    if (!fullName || !email || !mobile || !password) {
        msg.style.color = "red";
        msg.innerText = "All fields are required";
        return;
    }

    if (password.length < 6) {
        msg.style.color = "red";
        msg.innerText = "Password must be at least 6 characters";
        return;
    }

    try {
        const res = await fetch(`${API}/register`, {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({
                fullName,
                email,
                mobile,
                password
            })
        });

        const result = await res.json();

        if (res.ok) {
            msg.style.color = "green";
            msg.innerText = "Registration successful. Redirecting to login...";
            window.location.href = "index.html";
        } else {
            msg.style.color = "red";
            msg.innerText = result.message || "Registration failed";
        }

    } catch (error) {
        msg.style.color = "red";
        msg.innerText = "Server not reachable";
    }
}

async function login() {
    const email = document.getElementById("email").value;
    const password = document.getElementById("password").value;

    const msg = document.getElementById("msg");

    if (!email || !password) {
        msg.style.color = "red";
        msg.innerText = "All fields are required";
        return;
    }

    try {
        const res = await fetch(`${API}/login`, {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({
                email,
                password
            })
        });

        const result = await res.json();

        if (res.ok) {
            msg.style.color = "green";
            msg.innerText = "Login Successful";

            localStorage.setItem("user", JSON.stringify(result.user));

            setTimeout(() => {
                window.location.href = "home.html";
            }, 1000);

        } else {
            msg.style.color = "red";
            msg.innerText = result.message || "Invalid Credentials";
        }

    } catch (error) {
        msg.style.color = "red";
        msg.innerText = "Server not reachable";
    }
}