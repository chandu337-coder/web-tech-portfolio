function changeCourses() {
        document.querySelector("#title").style.color = "navy";
        let courses = document.querySelectorAll(".course");
        courses.forEach(function(course) {
            course.style.color = "blue";
        });
    }
