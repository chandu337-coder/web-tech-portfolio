let text = "for loop:\n";
    for (let i = 1; i <= 5; i++) {
        text += "Program " + i + "\n";
    }

    text += "\nwhile loop:\n";
    let count = 1;
    while (count <= 5) {
        text += count + " ";
        count++;
    }

    document.getElementById("output").textContent = text;
