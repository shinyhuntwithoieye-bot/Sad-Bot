const replies = [
    "Everything reminds me of Monday. 😔",
    "I was happy once... then the alarm rang.",
    "Even my Wi-Fi feels lonely.",
    "My favourite cloud moved away.",
    "The biscuit broke in my tea again.",
    "I waved at someone... they were waving at the person behind me.",
    "The pizza ended too soon. 💔",
    "Life is just loading screens.",
    "Another day... another sigh.",
    "Even my shadow left when it got dark.",
    "I bought ice cream... it melted.",
    "The rain understands me.",
    "I lost an argument with my blanket.",
    "My plant looks happier than I do.",
    "I dropped my last biscuit.",
    "My pillow misses me already.",
    "Today feels like a Monday pretending to be Friday.",
    "My phone battery understands my mood... it's at 1%.",
    "I opened the fridge... nothing exciting happened.",
    "At least the clouds are consistent. 🌧️",
    "My tea went cold before I drank it.",
    "Even my calculator gave up on me.",
    "The stars forgot my address.",
    "I blinked... and somehow things got worse.",
    "My sandwich looked disappointed.",
    "I missed the bus by two seconds.",
    "The cookie crumbled before I ate it.",
    "I lost a staring contest with the ceiling.",
    "The wind ignored me.",
    "My socks don't match today.",
    "I accidentally stepped on a Lego.",
    "Even my pillow looked tired.",
    "The sun came out... then left again.",
    "Nobody clapped for my yawn.",
    "The clouds are having a better day than me.",
    "My chair squeaked sadly.",
    "I forgot why I was sad... but I'm sure it was important.",
    "Even my reflection sighed.",
    "Another notification... it was just low battery.",
    "My cereal got soggy.",
    "The moon looks happier than me.",
    "I dropped my spoon.",
    "The cake was smaller than expected.",
    "Even my goldfish looks disappointed.",
    "My umbrella broke when it finally rained.",
    "The lift stopped at every floor.",
    "The weekend always ends too soon.",
    "My balloon lost its air.",
    "Even my coffee couldn't help today.",
    "I finished my snacks already.",
    "The queue was longer than my happiness.",
    "Everything feels slightly inconvenient today.",
    "My charger disappeared again.",
    "Even my wallpaper looks gloomy.",
    "The biscuit packet was empty.",
    "Someone ate the last slice of pizza.",
    "My notebook fell off the table.",
    "The TV remote is missing again.",
    "My shoelace came undone twice.",
    "Today feels grey.",
    "The rain forgot to stop.",
    "I wish clouds gave hugs.",
    "At least my blanket still believes in me.",
    "Maybe tomorrow will be less Monday.",
    "I sighed so much that I got tired.",
    "Even the ducks looked serious today.",
    "I looked outside... still cloudy.",
    "The elevator took forever.",
    "I opened a packet from the wrong side.",
    "The toast was burnt again.",
    "Life could use a pause button.",
    "The silence is louder today.",
    "Even my phone needs a nap.",
    "I think my luck is buffering."
];

function randomReply() {
    return replies[Math.floor(Math.random() * replies.length)];
}

function sendMessage() {

    const input = document.getElementById("userInput");
    const chat = document.getElementById("chat");

    const message = input.value.trim();

    if (message === "") return;

    chat.innerHTML += `
        <div class="user">
            <b>You:</b> ${message}
        </div>
    `;

    chat.innerHTML += `
        <div class="bot">
            <b>😔 Sad Bot:</b> ${randomReply()}
        </div>
    `;

    input.value = "";
    chat.scrollTop = chat.scrollHeight;
}

// Press Enter to send
document.getElementById("userInput").addEventListener("keypress", function(event) {
    if (event.key === "Enter") {
        sendMessage();
    }
});