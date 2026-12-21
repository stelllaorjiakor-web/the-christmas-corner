// ==========================
// CHRISTMAS SNOW
// ==========================

const snowContainer = document.getElementById("snow-container");

function createSnow() {

    const snow = document.createElement("span");

    snow.className = "snowflake";
    snow.textContent = "❄";

    snow.style.left = Math.random() * 100 + "vw";

    snow.style.fontSize =
        Math.random() * 12 + 8 + "px";

    snow.style.animationDuration =
        Math.random() * 5 + 5 + "s";

    snowContainer.appendChild(snow);

    setTimeout(() => snow.remove(), 10000);

}

setInterval(createSnow, 250);


// ==========================
// MAGICAL MAILBOX
// ==========================

const mailboxButton =
    document.getElementById("mailboxButton");

const mailFormContainer =
    document.getElementById("mailFormContainer");

mailboxButton.addEventListener("click", () => {

    mailFormContainer.classList.toggle("show");

    if (mailFormContainer.classList.contains("show")) {

        mailboxButton.querySelector("span").textContent =
            "YOUR MAILBOX IS OPEN 💌";

        mailFormContainer.scrollIntoView({
            behavior: "smooth",
            block: "center"
        });

    } else {

        mailboxButton.querySelector("span").textContent =
            "CLICK TO OPEN";

    }

});


// ==========================
// CHRISTMAS GIFTS
// ==========================

const surprises = [

    "You are someone's reason to smile. Never forget that! ❤️",

    "May your Christmas bring you unexpected happiness! 🎄",

    "You deserve beautiful things, lovely memories and genuine friendships! ✨"

];

document.querySelectorAll(".gift").forEach(gift => {

    gift.addEventListener("click", () => {

        const number = Number(gift.dataset.gift);

        document.getElementById("giftMessage").textContent =
            surprises[number];

        gift.style.transform = "scale(1.3) rotate(10deg)";

    });

});


// ==========================
// MESSAGE FORM
// ==========================

const messageForm =
    document.getElementById("messageForm");

const confirmation =
    document.getElementById("confirmation");

const publicMessages =
    document.getElementById("publicMessages");


messageForm.addEventListener("submit", event => {

    event.preventDefault();

    const name =
        document.getElementById("visitorName").value.trim();

    const message =
        document.getElementById("visitorMessage").value.trim();

    const type =
        document.getElementById("messageType").value;

    if (!message) {

        confirmation.textContent =
            "Please write something first ❤️";

        return;

    }

    const visitorName = name || "Anonymous";

    if (type === "public") {

        const empty =
            publicMessages.querySelector(".empty-message");

        if (empty) empty.remove();

        const card = document.createElement("div");

        card.className = "message-card";

        const heading = document.createElement("h3");

        heading.textContent = "🎄 " + visitorName;

        const paragraph = document.createElement("p");

        paragraph.textContent = message;

        card.appendChild(heading);
        card.appendChild(paragraph);

        publicMessages.prepend(card);

        confirmation.textContent =
            "Your message has appeared on the Christmas Wall! ❤️";

    } else {

        confirmation.textContent =
            "Your private message needs our secure inbox connection before delivery. 💌";

    }

    if (type === "public") {
        messageForm.reset();
    }

});


// ==========================
// CHRISTMAS COUNTDOWN
// ==========================

function updateCountdown() {

    const now = new Date();

    let christmas = new Date(
        now.getFullYear(),
        11,
        25
    );

    if (now > christmas) {

        christmas = new Date(
            now.getFullYear() + 1,
            11,
            25
        );

    }

    const difference = christmas - now;

    const days = Math.floor(
        difference / (1000 * 60 * 60 * 24)
    );

    const hours = Math.floor(
        (difference / (1000 * 60 * 60)) % 24
    );

    const minutes = Math.floor(
        (difference / (1000 * 60)) % 60
    );

    const seconds = Math.floor(
        (difference / 1000) % 60
    );

    document.getElementById("days").textContent = days;

    document.getElementById("hours").textContent = hours;

    document.getElementById("minutes").textContent = minutes;

    document.getElementById("seconds").textContent = seconds;

}

updateCountdown();

setInterval(updateCountdown, 1000);


// ==========================
// WELCOME
// ==========================

console.log("Welcome to The Christmas Corner! 🎄");
// ==========================
// STELLMOORA AI CHATBOT
// ==========================

const chatForm = document.getElementById("chatForm");
console.log("Stellmoora chatbot loaded!", chatForm);
const chatInput = document.getElementById("chatInput");
const chatMessages = document.getElementById("chatMessages");

chatForm.addEventListener("submit", async (event) => {
    console.log("Stellmoora Send button clicked!");
    event.preventDefault();

    const message = chatInput.value.trim();

    if (!message) return;

    const userMessage = document.createElement("div");
    userMessage.className = "user-message";
    userMessage.textContent = message;

    chatMessages.appendChild(userMessage);

    chatInput.value = "";

    const loading = document.createElement("div");
    loading.className = "bot-message";
    loading.textContent = "Stellmoora is thinking... ✨";

    chatMessages.appendChild(loading);

    try {
        const response = await fetch("/api/chat", {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({ message })
        });

        const data = await response.json();

        if (!response.ok) {
            throw new Error(data.error || "Something went wrong.");
        }

        loading.textContent = data.reply;

    } catch (error) {
        loading.textContent =
            "Oops! I couldn't connect just now. Please try again. ❤️";
    }

    chatMessages.scrollTop = chatMessages.scrollHeight;
});