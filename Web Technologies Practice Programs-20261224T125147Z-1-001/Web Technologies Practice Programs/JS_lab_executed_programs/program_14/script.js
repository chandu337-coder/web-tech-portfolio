let technologies = "HTML CSS Bootstrap JavaScript";
    let technologyArray = technologies.split(" ");
    technologyArray.reverse();
    let result = technologyArray.join(" | ");

    document.getElementById("output").textContent = result;
