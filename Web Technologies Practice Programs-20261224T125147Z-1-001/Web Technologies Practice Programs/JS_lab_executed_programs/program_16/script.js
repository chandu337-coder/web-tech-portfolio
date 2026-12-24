function runPopups() {
        alert("Welcome to Web Technologies Lab");
        let continueValue = confirm("Do you want to continue?");
        let studentName = prompt("Enter your name");
        document.getElementById("output").textContent =
            "Confirm returned: " + continueValue +
            " | Name: " + studentName;
    }
