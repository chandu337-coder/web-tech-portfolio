let marks = 84.7;
    let randomNumber = Math.floor(Math.random() * 10) + 1;

    document.getElementById("output").textContent =
        "round = " + Math.round(marks) + "\n" +
        "floor = " + Math.floor(marks) + "\n" +
        "ceil = " + Math.ceil(marks) + "\n" +
        "max = " + Math.max(78, 90, 85) + "\n" +
        "min = " + Math.min(78, 90, 85) + "\n" +
        "random 1-10 = " + randomNumber + "\n" +
        "sqrt(16) = " + Math.sqrt(16) + "\n" +
        "pow(2,3) = " + Math.pow(2, 3) + "\n" +
        "PI = " + Math.PI;
