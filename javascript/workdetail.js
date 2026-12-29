let workCover = document.querySelector(".workcover img");
let workTitle = document.querySelector(".workinfo h2");
let workDescription = document.querySelector(".workinfo p");
let workTools = document.querySelector(".workData div:first-child div:nth-child(2)");
let workAreas  = document.querySelector(".workData div:nth-child(2) div:nth-child(2)");
let workYear  = document.querySelector(".workData div:nth-child(3) div:nth-child(2)");

let workDetailBox = document.querySelector(".workDetail");

let nextProjectBtn = document.querySelector(".nextproject");

fetch('./works.json')
    .then(function (response) {
        return response.json();
    })
    .then(function (json) {
        //console.log(json);

        let project = new URLSearchParams(window.location.search).get("project");
        let workObject = json.find(function (work) {
            return work.link === project;
        });

        // Goes to the project list if the link has no project or a wrong one
        if(!workObject) {
            window.location.replace("index.html");
            return;
        }

        createWorkDetail(workObject);

        // Shows the images that are already on screen
        window.dispatchEvent(new Event("scroll"));
    });

function createWorkDetail(workObject) {
    workDetailBox.replaceChildren();

    workCover.setAttribute("src", workObject.cover);
    workTitle.textContent = workObject.title;
    workDescription.textContent = workObject.description;
    workTools.textContent = workObject.tools;
    workAreas.textContent = workObject.category
    workYear.textContent = workObject.year;

    let videos = workObject.videos || [];

    for(let i = 0; i < workObject.images.length; i++) {
        let row1 = document.createElement("div");
        row1.classList.add("row");
        row1.classList.add("reveal");

        let imgColumn = document.createElement("div");
        imgColumn.classList.add("twelve");
        imgColumn.classList.add("columns");

        let workImg = document.createElement("img");
        workImg.setAttribute("src", workObject.images[i].src);
        workImg.setAttribute("width", "100%");
        workImg.setAttribute("alt", "");

        row1.appendChild(imgColumn);
        imgColumn.appendChild(workImg);

        let row2 = document.createElement("div");
        row2.classList.add("row");

        let subtitleColumn = document.createElement("div");
        subtitleColumn.classList.add("twelve");
        subtitleColumn.classList.add("columns");

        let subtitle = document.createElement("h5");
        subtitle.textContent = workObject.images[i].title;

        let subtitleDescription = document.createElement("span");
        subtitleDescription.textContent = workObject.images[i].description;

        let midSpace = document.createElement("div");
        midSpace.classList.add("row");
        midSpace.classList.add("space-mid");

        row2.appendChild(subtitleColumn);
        subtitleColumn.appendChild(subtitle);
        subtitleColumn.appendChild(subtitleDescription);

        workDetailBox.appendChild(row1);
        workDetailBox.appendChild(row2);
        workDetailBox.appendChild(midSpace);
    }

    for(let i = 0; i < videos.length; i++) {
        let row3 = document.createElement("div");
        row3.classList.add("row");

        let vidColumn = document.createElement("div");
        vidColumn.classList.add("twelve");
        vidColumn.classList.add("columns");

        let workVid = document.createElement("video");
        workVid.setAttribute("controls", true);
        workVid.setAttribute("width", "100%");

        let workVidSrc = document.createElement("source");
        workVid.setAttribute("src", videos[i].src);
        workVid.setAttribute("type", "video/mp4");


        row3.appendChild(vidColumn);
        vidColumn.appendChild(workVid);
        workVid.appendChild(workVidSrc);

        let row4 = document.createElement("div");
        row4.classList.add("row");

        let subtitleColumn = document.createElement("div");
        subtitleColumn.classList.add("twelve");
        subtitleColumn.classList.add("columns");

        let subtitle = document.createElement("h5");
        subtitle.textContent = videos[i].title;

        let subtitleDescription = document.createElement("span");
        subtitleDescription.textContent = videos[i].description;

        let midSpace = document.createElement("div");
        midSpace.classList.add("row");
        midSpace.classList.add("space-mid");

        row4.appendChild(subtitleColumn);
        subtitleColumn.appendChild(subtitle);
        subtitleColumn.appendChild(subtitleDescription);

        workDetailBox.appendChild(row3);
        workDetailBox.appendChild(row4);
        workDetailBox.appendChild(midSpace);
    }
}
