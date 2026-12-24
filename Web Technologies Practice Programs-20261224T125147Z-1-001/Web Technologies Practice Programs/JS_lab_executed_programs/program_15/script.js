function calculateTotal(html, css, javascript) {
        return html + css + javascript;
    }

    let total = calculateTotal(80, 85, 90);
    document.getElementById("output").textContent = "Total = " + total;
