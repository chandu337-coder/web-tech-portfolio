let studentName = "Rahul";
    let marks = 85;
    let passed = true;
    let technologies = ["HTML", "CSS", "JavaScript"];
    let student = { name: "Rahul", semester: 3 };
    let result = null;
    let attendance;

    document.getElementById("output").textContent =
        "studentName: " + typeof studentName + "\n" +
        "marks: " + typeof marks + "\n" +
        "passed: " + typeof passed + "\n" +
        "technologies: " + typeof technologies + "\n" +
        "student: " + typeof student + "\n" +
        "attendance: " + attendance;
