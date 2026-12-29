let submenuItems = document.querySelectorAll(".submenu-item");
let submenuList = document.querySelector(".submenu-list");
let submenuArrow = document.querySelector(".submenu-arrow");

// FILTER WORKS

for(let i = 0; i < submenuItems.length; i++) {
    submenuItems[i].addEventListener("click", function () {
        document.querySelector(".submenu-item.active").classList.remove("active");
        submenuItems[i].classList.add("active");

        filterWorks(submenuItems[i].textContent.toUpperCase());
    })
}

function filterWorks(category) {
    let works = document.querySelectorAll(".work");

    for(let i = 0; i < works.length; i++) {
        let categories = works[i].dataset.submenu.split(",");

        if(category === "ALL WORK" || categories.includes(category)) {
            works[i].style.display = "block";
        } else {
            works[i].style.display = "none";
        }
    }

    // Back to the top, since the menu can be used from anywhere in the list
    window.scrollTo(0, 0);

    // Shows the works that moved into the screen
    window.dispatchEvent(new Event("scroll"));
}

// SUBMENU ARROW (MOBILE)

submenuList.addEventListener("scroll", function () {
    let scrollEnd = submenuList.scrollWidth - submenuList.clientWidth;

    if(submenuList.scrollLeft >= scrollEnd - 1) {
        submenuArrow.classList.add("end");
    } else {
        submenuArrow.classList.remove("end");
    }
})

submenuArrow.addEventListener("click", function () {
    if(submenuArrow.classList.contains("end")) {
        submenuList.scrollTo({left: 0, behavior: "smooth"});
    } else {
        submenuList.scrollBy({left: submenuList.clientWidth, behavior: "smooth"});
    }
})
