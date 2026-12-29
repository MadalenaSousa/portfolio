let row = document.querySelector(".works");

fetch('./works.json')
    .then(function (response) {
        return response.json();
    })
    .then(function (json) {
        //console.log(json);

        createWork(json);

        // Shows the works that are already on screen
        window.dispatchEvent(new Event("scroll"));
    });

function createWork(json) {
    for(let i = 0; i < json.length; i++) {
        let divBox = document.createElement("a");
        divBox.setAttribute("href", "work.html?project=" + json[i].link);
        divBox.classList.add("work");
        divBox.classList.add("reveal");
        divBox.dataset.submenu = json[i].submenu;

        let workImg = document.createElement("img");
        workImg.setAttribute("src", json[i].cover);
        workImg.setAttribute("alt", "");

        let workText = document.createElement("div");

        let title = document.createElement("div");
        title.textContent = json[i].title;
        title.style.fontWeight = "Bold";

        let tools = document.createElement("div");
        tools.classList.add("work-tools");
        tools.textContent = json[i].tools;

        workText.appendChild(title);
        workText.appendChild(tools);

        divBox.appendChild(workImg);
        divBox.appendChild(workText);

        row.appendChild(divBox);
    }
}




