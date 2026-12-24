let course = "Web Technologies";
    let firstName = "Asha";
    let lastName = "Patil";

    document.getElementById("output").textContent =
        "length = " + course.length + "\n" +
        "charAt(0) = " + course.charAt(0) + "\n" +
        "indexOf(space) = " + course.indexOf(" ") + "\n" +
        "substring = " + course.substring(0, 3) + "\n" +
        "upper = " + course.toUpperCase() + "\n" +
        "lower = " + course.toLowerCase() + "\n" +
        "full name = " + firstName + " " + lastName;
