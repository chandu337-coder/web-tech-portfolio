const courseName = "Web Technologies";
    let registeredStudents = 0;

    function displayWelcome() {
        let name = document.getElementById("studentName").value.trim();
        let output = document.getElementById("welcomeMessage");
        if (name === "") {
            output.textContent = "Please enter your name.";
            output.className = "error";
        } else {
            output.textContent = "Welcome " + name + " to " + courseName + "!";
            output.className = "success";
        }
    }

    document.getElementById("welcomeButton").addEventListener("click", displayWelcome);

    document.getElementById("highlightButton").addEventListener("click", function() {
        let courses = document.getElementsByClassName("course");
        for (let i = 0; i < courses.length; i++) {
            courses[i].classList.toggle("highlight");
        }
    });

    document.getElementById("addCourseButton").addEventListener("click", function() {
        let newCourse = document.createElement("p");
        newCourse.textContent = "Node.js";
        newCourse.className = "course";
        document.getElementById("courseList").appendChild(newCourse);
    });

    document.getElementById("calculateButton").addEventListener("click", function() {
        let html = Number(document.getElementById("htmlMarks").value);
        let css = Number(document.getElementById("cssMarks").value);
        let js = Number(document.getElementById("jsMarks").value);
        let total = html + css + js;
        let average = Number((total / 3).toFixed(2));
        let result;

        if (average >= 90) result = "Excellent";
        else if (average >= 75) result = "Very Good";
        else if (average >= 60) result = "Good";
        else if (average >= 40) result = "Pass";
        else result = "Needs Improvement";

        document.getElementById("marksResult").innerHTML =
            "<b>Total:</b> " + total + "<br>" +
            "<b>Average:</b> " + average + "<br>" +
            "<b>Result:</b> " + result;
    });

    document.getElementById("registrationForm").addEventListener("submit", function(event) {
        event.preventDefault();

        let email = document.getElementById("email").value.trim();
        let username = document.getElementById("username").value.trim();
        let password = document.getElementById("password").value;
        let output = document.getElementById("registrationMessage");
        let semesters = document.getElementsByName("semester");
        let selectedSemester = null;

        for (let i = 0; i < semesters.length; i++) {
            if (semesters[i].checked) selectedSemester = semesters[i].value;
        }

        if (email === "" || username === "" || password === "") {
            output.textContent = "Please complete all fields.";
            output.className = "error";
        } else if (!email.includes("@")) {
            output.textContent = "Enter a valid email.";
            output.className = "error";
        } else if (password.length < 6) {
            output.textContent = "Password must contain at least 6 characters.";
            output.className = "error";
        } else if (selectedSemester === null) {
            output.textContent = "Select a semester.";
            output.className = "error";
        } else {
            registeredStudents++;
            output.innerHTML =
                "Registration successful!<br>" +
                "Student: " + username + "<br>" +
                "Semester: " + selectedSemester + "<br>" +
                "Registered Students: " + registeredStudents;
            output.className = "success";
        }
    });
