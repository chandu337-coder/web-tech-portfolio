let button = document.getElementById("messageButton");
    button.addEventListener("click", showMessage);

    function showMessage() {
        document.getElementById("message").textContent =
            "Welcome to Web Technologies Laboratory";
    }
