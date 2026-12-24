let marks = 82;
    let grade;

    if (marks >= 90) grade = "A+";
    else if (marks >= 75) grade = "A";
    else if (marks >= 60) grade = "B";
    else if (marks >= 40) grade = "Pass";
    else grade = "Needs Improvement";

    document.getElementById("result").textContent =
        "Marks: " + marks + " | Result: " + grade;
