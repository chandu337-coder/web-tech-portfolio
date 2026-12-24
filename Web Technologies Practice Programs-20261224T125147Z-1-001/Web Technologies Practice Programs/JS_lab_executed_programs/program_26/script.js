document.getElementById("signupForm").addEventListener("submit", function(event) {
        event.preventDefault();

        let email = document.getElementById("email").value.trim();
        let username = document.getElementById("username").value.trim();
        let password = document.getElementById("password").value;
        let error = document.getElementById("error");
        let success = document.getElementById("success");

        error.textContent = "";
        success.textContent = "";

        if (email === "" || username === "" || password === "") {
            error.textContent = "All fields are required.";
        } else if (!email.includes("@")) {
            error.textContent = "Enter a valid email address.";
        } else if (password.length < 6) {
            error.textContent = "Password must contain at least 6 characters.";
        } else {
            success.textContent = "Registration successful. Welcome " + username + "!";
        }
    });
