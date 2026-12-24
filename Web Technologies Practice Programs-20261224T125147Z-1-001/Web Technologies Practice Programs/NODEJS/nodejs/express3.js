var express = require('express');
var mysql = require('mysql');
var bodyParser = require('body-parser');

var app = express(); 
var urlencodedParser = bodyParser.urlencoded({extended:true});


var con = mysql.createConnection({
    host: "127.0.0.1",
    user: "root",
    password: "",
    database: "d1"
});

con.connect(function(err){
    if(err) throw err;
    console.log("Connected to MySQL");
});


app.get('/send', function(req, res) {
    var rr = "<html>";
    rr += "<body>";
    rr += "<form method='POST' action='/thank'>";
   rr = rr+"name "+"<input type='text' name='one' value=' '>";
   rr = rr+"roll number"+"<input type='number' name='two' value=' '>";
    rr = rr+"percentage "+"<input type='number' name='three' value=' '>";
    rr += "<input type='submit' value='Send'>";
    rr += "</form>";
    rr += "<br><a href='/students'>View All Students</a>";
    rr += "</body></html>";
    res.send(rr);
});

app.post('/thank', urlencodedParser, function(req, res) {
    name = req.body.one;
  roll=req.body.two;
  percentage=req.body.three;
  var sql =" insert into student(name,roll,percentage) values('"+name+"',"+roll+","+percentage+")";

    con.query(sql, function(err, result) {
        if(err) throw err;
        console.log("Record inserted");
        res.send("Record inserted successfully: " + name + "<br><br><a href='/students'>View All Students</a>");
    });
});


app.get('/students', function(req, res) {
    var sql = "SELECT * FROM student";

    con.query(sql, function(err, result) {
        if(err) throw err;

        var html = "<html><body>";
        html += "<h2>All Students</h2>";
        html += "<table border='1' cellpadding='5'>";
        html += "<tr><th>Name</th><th>Roll</th><th>Percentage</th></tr>";

        result.forEach(function(row) {
            html += "<tr>";
            html += "<td>" + row.Name + "</td>";
            html += "<td>" + row.roll + "</td>";
            html += "<td>" + row.percentage + "</td>";
            html += "</tr>";
        });

        html += "</table><br>";
        html += "<a href='/send'>Go Back to Form</a>";
        html += "</body></html>";

        res.send(html);
    });
});


app.listen(9000, function(){
    console.log("Server running at http://localhost:9000/send");
});

