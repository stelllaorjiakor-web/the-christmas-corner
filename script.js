// ==================================
// THE CHRISTMAS CORNER
// ==================================


// ==================================
// CHRISTMAS SNOW
// ==================================

const snowContainer = document.getElementById("snow-container");

function createSnow() {

    if (!snowContainer) return;

    const snow = document.createElement("span");

    snow.className = "snowflake";
    snow.textContent = "❄";

    snow.style.left = Math.random() * 100 + "vw";

    snow.style.fontSize =
        Math.random() * 12 + 8 + "px";

    snow.style.animationDuration =
        Math.random() * 5 + 5 + "s";

    snowContainer.appendChild(snow);

    setTimeout(() => {
        snow.remove();
    }, 10000);

}

if (snowContainer) {
    setInterval(createSnow, 250);
}


// ==================================
// CHRISTMAS GIFTS
// ==================================

const surprises = [

    "You are someone's reason to smile. Never forget that! ❤️",

    "May your Christmas bring you unexpected happiness! 🎄",

    "You deserve beautiful things, lovely memories and genuine friendships! ✨"

];

const gifts = document.querySelectorAll(".gift");

const giftMessage = document.getElementById("giftMessage");

gifts.forEach(gift => {

    gift.addEventListener("click", () => {

        const number = Number(gift.dataset.gift);

        if (surprises[number] && giftMessage) {

            giftMessage.textContent = surprises[number];

        }

        gifts.forEach(item => {
            item.style.transform = "";
        });

        gift.style.transform = "scale(1.3) rotate(10deg)";

    });

});


// ==================================
// WELCOME
// ==================================

console.log("Welcome to The Christmas Corner! 🎄");
console.log("Christmas magic is loading... ✨");


// ==================================
// STELLMOORA - CONVERSATIONAL CHATBOT
// ==================================

const chatForm = document.getElementById("chatForm");
const chatInput = document.getElementById("chatInput");
const chatMessages = document.getElementById("chatMessages");

let visitorName = sessionStorage.getItem("visitorName") || "";
let lastTopic = "";


// Only activate the chatbot if all elements exist

if (chatForm && chatInput && chatMessages) {


    // ==================================
    // STELLMOORA'S REPLIES
    // ==================================

    function getStellmooraReply(message) {

        const text = message.toLowerCase().trim();

        const randomReply = replies =>
            replies[Math.floor(Math.random() * replies.length)];


        // REMEMBER VISITOR'S NAME

        const nameMatch = message.match(
            /(?:my name is|call me|you can call me)\s+([a-z]+)/i
        );

        if (nameMatch) {

            visitorName = nameMatch[1];

            sessionStorage.setItem("visitorName", visitorName);

            return `It's lovely to meet you, ${visitorName}! ❤️ I'll remember your name while we're chatting.`;

        }


        // GREETINGS

        if (/\b(hello|hi|hey|hiya)\b/.test(text)) {

            return visitorName
                ? `Hey again, ${visitorName}! 😂❤️ How are you doing?`
                : "Heyyy! 🎄 Welcome! What's your name? I'd love to know!";

        }


        // ASKING HER NAME

        if (
            text.includes("who are you") ||
            text.includes("your name")
        ) {

            return "I'm Stellmoora! Your cheerful Christmas companion. 😂🎄 And who am I chatting with?";

        }


        // ASKING VISITOR'S NAME

        if (
            text.includes("what is my name") ||
            text.includes("whats my name") ||
            text.includes("what's my name") ||
            text.includes("do you know my name") ||
            text.includes("remember my name") ||
            text.includes("who am i")
        ) {

            return visitorName
                ? `Of course! You're ${visitorName}! ❤️`
                : "Not yet! Tell me your name using 'My name is ...' 😊";

        }


        // HOW ARE YOU?

        if (text.includes("how are you")) {

            return "I'm wonderful! Spreading Christmas cheer is my favourite job. 😂 What about you?";

        }


        // CHRISTMAS

        if (text.includes("christmas")) {

            lastTopic = "Christmas";

            return randomReply([

                "Christmas is about love, kindness, giving and celebrating the birth of Jesus! ❤️🎄",

                "It's the season of beautiful memories, thoughtful gifts and spreading joy!",

                "Christmas magic isn't just in decorations. It's in the kindness we show others! ✨"

            ]);

        }


        // JOKES

        if (
            text.includes("joke") ||
            text.includes("funny")
        ) {

            lastTopic = "jokes";

            return randomReply([

                "Why did the Christmas tree visit the barber? It needed trimming! 😂",

                "What do elves learn in school? The elf-abet! 😭",

                "Why was the snowman looking through carrots? He was picking his nose! ☃️"

            ]);

        }


        // BIBLE AND FAITH

        if (
            text.includes("bible") ||
            text.includes("god") ||
            text.includes("jesus") ||
            text.includes("faith")
        ) {

            lastTopic = "faith";

            return randomReply([

                "Jeremiah 29:11 reminds us that God has plans for our future, filled with hope. ❤️",

                "Philippians 4:13 reminds us that Christ gives us strength.",

                "Psalm 46:1 reminds us that God is our refuge and strength. 🙏"

            ]);

        }


        // FEELINGS

        if (
            text.includes("sad") ||
            text.includes("lonely") ||
            text.includes("upset") ||
            text.includes("worried")
        ) {

            lastTopic = "feelings";

            return "I'm sorry things feel difficult right now. ❤️ Would you like to tell me what's bothering you? You can also talk to someone you trust.";

        }


        // FRIENDSHIP

        if (text.includes("friend")) {

            lastTopic = "friendship";

            return "A genuine friend respects you, supports your growth and allows you to be yourself. ❤️";

        }


        // GIFTS

        if (
            text.includes("gift") ||
            text.includes("present")
        ) {

            lastTopic = "gifts";

            return "How about a handwritten letter, a personalised card or something handmade? Thoughtful gifts are special! 🎁";

        }


        // TRIVIA

        if (
            text.includes("trivia") ||
            text.includes("fact")
        ) {

            lastTopic = "trivia";

            return "Here's a Christmas fact: The word Christmas comes from the phrase 'Christ's Mass'. Interesting, right? 🎄";

        }


        // FOLLOW-UP QUESTIONS

        if (
            text.includes("tell me more") ||
            text.includes("more about that")
        ) {

            if (lastTopic === "Christmas") {

                return "Christmas is also a wonderful opportunity to reconnect with people, forgive, give and show appreciation. ❤️";

            }

            if (lastTopic === "faith") {

                return "You can grow your faith through prayer, reading Scripture and practising kindness every day. 🙏";

            }

            if (lastTopic === "friendship") {

                return "Good friendships are built on honesty, respect, trust and understanding. Never feel pressured to change who you are to fit in.";

            }

            return "I'd love to! What part would you like us to explore? 😊";

        }


        // THANK YOU

        if (text.includes("thank")) {

            return `You're welcome${visitorName ? ", " + visitorName : ""}! ❤️`;

        }


        // GOODBYE

        if (/\b(bye|goodbye)\b/.test(text)) {

            return `Bye${visitorName ? ", " + visitorName : ""}! Keep spreading kindness! 🎄❤️`;

        }


        // DEFAULT REPLIES

        return randomReply([

            "Ooooh! Tell me more. 👀",

            "Now you've got my attention! 😂",

            "That's interesting! What made you think about that?",

            "I'm listening! ❤️",

            "Hmmmm! Let's talk about it."

        ]);

    }


    // ==================================
    // CHAT FORM EVENT LISTENER
    // ==================================

    chatForm.addEventListener("submit", function(event) {

        event.preventDefault();

        const message = chatInput.value.trim();

        if (!message) return;


        // DISPLAY VISITOR MESSAGE

        const userMessage = document.createElement("div");

        userMessage.className = "user-message";

        userMessage.textContent = message;

        chatMessages.appendChild(userMessage);

        chatInput.value = "";


        // STELLMOORA TYPING ANIMATION

        const typingMessage = document.createElement("div");

        typingMessage.className = "bot-message typing-indicator";

        typingMessage.textContent = "Stellmoora is typing... 💬";

        chatMessages.appendChild(typingMessage);

        chatMessages.scrollTop = chatMessages.scrollHeight;


        // GENERATE BOT REPLY

        setTimeout(function() {

            typingMessage.remove();

            const botMessage = document.createElement("div");

            botMessage.className = "bot-message";

            botMessage.textContent = getStellmooraReply(message);

            chatMessages.appendChild(botMessage);

            chatMessages.scrollTop = chatMessages.scrollHeight;

        }, 1500);

    })
};
