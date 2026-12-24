function addTechnology() {
        let item = document.createElement("li");
        item.textContent = "JavaScript";
        document.getElementById("technologyList").appendChild(item);
    }

    function removeTechnology() {
        let list = document.getElementById("technologyList");
        if (list.lastElementChild) {
            list.removeChild(list.lastElementChild);
        }
    }
