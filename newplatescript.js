function goBack() {
            // This opens index.html in the same tab
            window.location.href = "index.html#plate2";
        }

function goBack() {
    window.location.href = "index.html#plate2";
}
document.body.classList.add("first-bg");
document.addEventListener("DOMContentLoaded", function () {
    const startBtn = document.getElementById("startBtn");
    const dialogueBox1 = document.getElementById("dialogueBox");
    const dialogueBox2 = document.getElementById("dialogueBox2");
    const dialogueBox3 = document.getElementById("dialogueBox3");
    
    const nextBtn1 = document.getElementById("nextBtn1");
    const nextBtn2 = document.getElementById("nextBtn2");

    // Reset all dialogue states
    [dialogueBox1, dialogueBox2, dialogueBox3].forEach(box => box.classList.remove("active"));

    // Set initial background
    document.body.classList.add("first-bg");


    startBtn.addEventListener("click", function () {
        startBtn.style.display = "none";
        dialogueBox1.classList.add("active");
    });

    nextBtn1.addEventListener("click", function () {
        dialogueBox1.classList.remove("active");
        dialogueBox2.classList.add("active");
        document.body.classList.add("second-bg"); // Second background image

        switchBackground("second-bg");


    });

    nextBtn2.addEventListener("click", function () {
        dialogueBox2.classList.remove("active");
        dialogueBox3.classList.add("active");
        document.body.classList.add("third-bg"); // Optional: third background

        switchBackground("third-bg");


        
    });
});


function switchBackground(newClass) {
    document.body.classList.remove("first-bg", "second-bg", "third-bg");

    // Temporarily reduce opacity for a smooth fade
    document.body.style.setProperty('--bg-opacity', '0');
    document.body.classList.add(newClass);

    // Let transition finish before restoring opacity
    setTimeout(() => {
        document.body.style.setProperty('--bg-opacity', '1');
    }, 50);
}

const nextBtn3 = document.getElementById("nextBtn3");

nextBtn3.addEventListener("click", function () {
    window.location.href = "minigame.html"; // Replace with your actual destination if needed
});
