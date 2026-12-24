function highlightCourses() {
        let courses = document.getElementsByClassName("course");
        for (let i = 0; i < courses.length; i++) {
            courses[i].style.backgroundColor = "lightyellow";
            courses[i].style.fontWeight = "bold";
        }
    }
