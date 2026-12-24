function displayName() {
        let name = document.getElementById("studentName").value;
        let output = document.getElementById("output");
        output.innerHTML = "<b>Welcome " + name + "</b>";
        output.style.color = "green";
    }
