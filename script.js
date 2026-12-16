let words = [
    "am Software Engineering Student",
    "am Web Developer",
    "am Creative Thinker",
    "am Technology Lover"
];

let wordIndex = 0;
let letterIndex = 0;
let isDeleting = false;

let typing = document.getElementById("typing");

function typeText() {

    let currentWord = words[wordIndex];

    if (isDeleting) {

        typing.textContent = currentWord.substring(0, letterIndex - 1);
        letterIndex--;

    } else {

        typing.textContent = currentWord.substring(0, letterIndex + 1);
        letterIndex++;

    }

    let speed = isDeleting ? 60 : 120;

    if (!isDeleting && letterIndex === currentWord.length) {

        isDeleting = true;
        speed = 1500;

    } else if (isDeleting && letterIndex === 0) {

        isDeleting = false;

        wordIndex++;

        if (wordIndex === words.length) {
            wordIndex = 0;
        }

    }

    setTimeout(typeText, speed);
}
typeText();
let modeBtn = document.getElementById("modeBtn");

modeBtn.addEventListener("click", function() {

    document.body.classList.toggle("dark-mode");

    if (document.body.classList.contains("dark-mode")) {
        modeBtn.textContent = "☀️ Light Mode";
    } else {
        modeBtn.textContent = "🌙 Dark Mode";
    }

});
