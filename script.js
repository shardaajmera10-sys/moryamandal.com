// Smooth animation

window.onload = function () {

document.body.style.opacity = "1";

};

console.log("Ganpati Bappa Morya 🙏");const music = document.getElementById("bgMusic");
const btn = document.getElementById("musicBtn");

btn.addEventListener("click", () => {
    if (music.paused) {
        music.play();
        btn.innerHTML = "🔇 Stop Music";
    } else {
        music.pause();
        btn.innerHTML = "🔊 Play Music";
    }
});const targetDate = new Date("September 14, 2026 09:00:00").getTime();

function updateCountdown() {
    const now = new Date().getTime();
    const distance = targetDate - now;

    if (distance < 0) {
        document.getElementById("countdown").innerHTML =
        "🙏 गणपति बाप्पा मोरया 🙏";
        return;
    }

    const days = Math.floor(distance / (1000 * 60 * 60 * 24));
    const hours = Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
    const minutes = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
    const seconds = Math.floor((distance % (1000 * 60)) / 1000);

    document.getElementById("countdown").innerHTML =
        `${days} Days : ${hours} Hours : ${minutes} Minutes : ${seconds} Seconds`;
}

updateCountdown();
setInterval(updateCountdown, 1000);