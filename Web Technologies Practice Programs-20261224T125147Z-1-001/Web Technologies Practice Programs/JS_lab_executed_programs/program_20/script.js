function showSemester() {
        let semesters = document.getElementsByName("semester");
        let selected = "Not selected";
        for (let i = 0; i < semesters.length; i++) {
            if (semesters[i].checked) selected = semesters[i].value;
        }
        document.getElementById("result").textContent = "Semester: " + selected;
    }
