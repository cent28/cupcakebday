function showNextPlate() {
    const plate1 = document.getElementById("plate1");
    const plate2 = document.getElementById("plate2");

    plate1.classList.add("fade-out");
    plate1.addEventListener("animationend", function handler() {
        plate1.style.display = "none";
        plate1.classList.remove("fade-out");
        plate1.removeEventListener("animationend", handler);

        plate2.style.display = "block";
        plate2.classList.add("fade-in");
    });
}


function backToPlate2() {
    const blankPage = document.getElementById("blankPage");
    const plate2 = document.getElementById("plate2");

    blankPage.style.display = "none";
    plate2.style.display = "block";
    requestAnimationFrame(() => plate2.classList.add("show"));
}


function openModal() {
    const modal = document.getElementById("mailModal");
    modal.style.display = "block";
    modal.classList.remove("fade-out");
    modal.classList.add("fade-in");
}

function closeModal() {
    const modal = document.getElementById("mailModal");
    modal.classList.remove("fade-in");
    modal.classList.add("fade-out");

    modal.addEventListener("animationend", function handler() {
        modal.style.display = "none";
        modal.removeEventListener("animationend", handler);
    });
}


function openPlate3() {
    window.open("plate3.html", "_blank");
}

function backToPlate2() {
    document.getElementById("blankPage").style.display = "none";
    document.getElementById("plate2").style.display = "block";
}



