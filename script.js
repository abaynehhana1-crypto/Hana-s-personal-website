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
let contactForm = document.getElementById("contactForm");

if (contactForm) {

    contactForm.addEventListener("submit", function(e) {

        e.preventDefault();

        let name = document.getElementById("name").value.trim();
        let email = document.getElementById("email").value.trim();
        let reason = document.getElementById("reason").value;
        let message = document.getElementById("message").value.trim();
        let agreement = document.getElementById("agreement").checked;

        let response = document.querySelector('input[name="response"]:checked');

        let emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

        if (name === "") {
            alert("Please enter your name!");
            return;
        }

        if (!emailPattern.test(email)) {
            alert("Please enter a valid email address!");
            return;
        }

        if (reason === "") {
            alert("Please select a reason for contact!");
            return;
        }

        if (!response) {
            alert("Please select your preferred response!");
            return;
        }

        if (message === "") {
            alert("Please write your message!");
            return;
        }

        if (!agreement) {
            alert("Please agree before submitting!");
            return;
        }

        alert("Your message has been submitted successfully! ❤️");

        window.location.href = "success.html";

    });
}
