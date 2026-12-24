let htmlMarks = 80;
    let cssMarks = 85;
    let jsMarks = 90;

    let total = htmlMarks + cssMarks + jsMarks;
    let average = total / 3;
    let converted = Number("95");
    let integerValue = parseInt("42.7");
    let floatValue = parseFloat("42.7");

    document.getElementById("output").innerHTML =
        "Total = " + total + "<br>" +
        "Average = " + average.toFixed(2) + "<br>" +
        'Number("95") = ' + converted + "<br>" +
        'parseInt("42.7") = ' + integerValue + "<br>" +
        'parseFloat("42.7") = ' + floatValue;
