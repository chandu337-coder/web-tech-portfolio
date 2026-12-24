let marks = 75;
    let attendance = 80;
    let eligible = marks >= 40 && attendance >= 75;

    document.getElementById("output").innerHTML =
        "marks > 40 : " + (marks > 40) + "<br>" +
        '75 == "75" : ' + (marks == "75") + "<br>" +
        '75 === "75" : ' + (marks === "75") + "<br>" +
        "Eligible : " + eligible;
