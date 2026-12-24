let technologies = ["HTML", "CSS", "Bootstrap", "JavaScript"];
    technologies.push("Node.js");

    let list = document.getElementById("list");
    for (let i = 0; i < technologies.length; i++) {
        let item = document.createElement("li");
        item.textContent = technologies[i];
        list.appendChild(item);
    }
