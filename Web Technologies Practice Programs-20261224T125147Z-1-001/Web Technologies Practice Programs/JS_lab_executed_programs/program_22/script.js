function highlightPage() {
        let paragraphs = document.getElementsByTagName("p");
        for (let i = 0; i < paragraphs.length; i++) {
            paragraphs[i].style.backgroundColor = "green";
            paragraphs[i].style.color = "white";
        }

        let headings = document.getElementsByTagName("h1");
        headings[0].style.backgroundColor = "red";
        headings[0].style.color = "white";
    }
