const envelope = document.getElementById("envelope");
const letter = document.getElementById("letter");
const typeText = document.getElementById("typeText");
const counter = document.getElementById("counter");
const noBtn = document.getElementById("noBtn");
const yesBtn = document.getElementById("yesBtn");
const loveSound = document.getElementById("loveSound");

let noScale = 1;

/* ABRIR SOBRE */

envelope.addEventListener("click", () => {
    envelope.classList.add("open");

    setTimeout(() => {
        envelope.style.display = "none";
        letter.style.display = "block";
        startTyping();
        updateCounter();
    }, 800);
});

/* MAQUINA DE ESCRIBIR */

const text = "¿Quieres ser mi San Valentín? 💜";
let i = 0;

function startTyping() {
    if (i < text.length) {
        typeText.innerHTML += text.charAt(i);
        i++;
        setTimeout(startTyping, 50);
    }
}

/* CONTADOR DESDE 16 FEB 2025 */

function updateCounter() {
    const startDate = new Date("2025-02-16");
    const now = new Date();
    const diff = now - startDate;

    const days = Math.floor(diff / (1000 * 60 * 60 * 24));

    counter.innerText = "Llevamos juntas " + days + " días 💞";
}

/* BOTON NO HUYE */

noBtn.addEventListener("mouseover", () => {
    const x = Math.random() * (window.innerWidth - 100);
    const y = Math.random() * (window.innerHeight - 50);

    noBtn.style.position = "absolute";
    noBtn.style.left = x + "px";
    noBtn.style.top = y + "px";

    noScale -= 0.1;
    if (noScale > 0.2) {
        noBtn.style.transform = `scale(${noScale})`;
    }
});

/* BOTON SI */

yesBtn.addEventListener("click", () => {
    loveSound.play();
    explodeHearts();

    const message = document.createElement("h1");
    message.innerText = "TE AMO 🩶";
    message.style.position = "absolute";
    message.style.bottom = "10%";
    message.style.width = "100%";
    message.style.textAlign = "center";
    message.style.color = "white";
    message.style.textShadow = "0 0 20px #b266ff";

    document.body.appendChild(message);
});

/* EXPLOSION */

function explodeHearts() {
    for (let i = 0; i < 40; i++) {
        const heart = document.createElement("div");
        heart.classList.add("heart");

        heart.style.left = Math.random() * window.innerWidth + "px";
        heart.style.top = Math.random() * window.innerHeight + "px";

        document.body.appendChild(heart);

        setTimeout(() => heart.remove(), 3000);
    }
}
