
// ===================================
// MCA BOYS - PARTY COUNTDOWN
// ===================================

// Party date: 19 December 2026, 7:00 PM IST
const partyDate = new Date("2026-12-19T19:00:00+05:30").getTime();

function updateCountdown() {

    const now = new Date().getTime();

    const difference = partyDate - now;

    // Get HTML elements
    const daysElement = document.getElementById("days");
    const hoursElement = document.getElementById("hours");
    const minutesElement = document.getElementById("minutes");
    const secondsElement = document.getElementById("seconds");
    const messageElement = document.getElementById("countdown-message");

    // Check whether party time has arrived
    if (difference <= 0) {

        daysElement.innerText = "00";
        hoursElement.innerText = "00";
        minutesElement.innerText = "00";
        secondsElement.innerText = "00";

        messageElement.innerText =
            "🎉 THE PARTY IS ON! LET'S CELEBRATE! 🎉";

        return;
    }

    // Calculate remaining time
    const days = Math.floor(difference / (1000 * 60 * 60 * 24));

    const hours = Math.floor(
        (difference / (1000 * 60 * 60)) % 24
    );

    const minutes = Math.floor(
        (difference / (1000 * 60)) % 60
    );

    const seconds = Math.floor(
        (difference / 1000) % 60
    );

    // Update HTML
    daysElement.innerText = String(days).padStart(2, "0");
    hoursElement.innerText = String(hours).padStart(2, "0");
    minutesElement.innerText = String(minutes).padStart(2, "0");
    secondsElement.innerText = String(seconds).padStart(2, "0");
}

// Run countdown immediately
updateCountdown();

// Update every second
setInterval(updateCountdown, 1000);


// ===================================
// FALLING CONFETTI ANIMATION
// ===================================

const canvas = document.getElementById("confetti-canvas");
const ctx = canvas.getContext("2d");

let confettiPieces = [];

function resizeCanvas() {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
}

window.addEventListener("resize", resizeCanvas);
resizeCanvas();

const colors = [
    "#ffd700",
    "#ff3030",
    "#00e5ff",
    "#a855f7",
    "#ffffff",
    "#ff69b4"
];

function createConfetti() {
    for (let i = 0; i < 100; i++) {
        confettiPieces.push({
            x: Math.random() * canvas.width,
            y: Math.random() * canvas.height - canvas.height,
            size: Math.random() * 7 + 3,
            speed: Math.random() * 2 + 1,
            color: colors[Math.floor(Math.random() * colors.length)],
            rotation: Math.random() * 360
        });
    }
}

function animateConfetti() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    confettiPieces.forEach((piece) => {
        ctx.save();

        ctx.translate(piece.x, piece.y);
        ctx.rotate(piece.rotation * Math.PI / 180);

        ctx.fillStyle = piece.color;
        ctx.fillRect(
            -piece.size / 2,
            -piece.size / 2,
            piece.size,
            piece.size
        );

        ctx.restore();

        piece.y += piece.speed;
        piece.rotation += 2;

        if (piece.y > canvas.height) {
            piece.y = -10;
            piece.x = Math.random() * canvas.width;
        }
    });

    requestAnimationFrame(animateConfetti);
}

createConfetti();
animateConfetti();


// POSTER ZOOM FUNCTIONALITY

const poster = document.getElementById("partyPoster");
const modal = document.getElementById("posterModal");
const closePoster = document.getElementById("closePoster");

poster.addEventListener("click", () => {
    modal.style.display = "flex";
});

closePoster.addEventListener("click", () => {
    modal.style.display = "none";
});

modal.addEventListener("click", (event) => {
    if (event.target === modal) {
        modal.style.display = "none";
    }
});

// ===================================
// VIP GUEST SCROLL ANIMATION
// ===================================

const guestCards = document.querySelectorAll(".guest-card");

const guestObserver = new IntersectionObserver(
    (entries, observer) => {

        entries.forEach((entry) => {

            if (entry.isIntersecting) {

                entry.target.classList.add("show-guest");

                observer.unobserve(entry.target);
            }

        });

    },
    {
        threshold: 0.2
    }
);

guestCards.forEach((card) => {
    guestObserver.observe(card);
});
