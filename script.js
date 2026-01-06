const eventDate = new Date("Feb 20, 2026 09:00:00").getTime();

const updateTimer = () => {
    const now = new Date().getTime();
    const diff = eventDate - now;

    // Time calculations
    const d = Math.floor(diff / (1000 * 60 * 60 * 24));
    const h = Math.floor((diff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
    const m = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));
    const s = Math.floor((diff % (1000 * 60)) / 1000);

    // Update HTML
    const daysEl = document.getElementById("days");
    if (daysEl) {
        daysEl.innerText = d;
        document.getElementById("hours").innerText = h;
        document.getElementById("minutes").innerText = m;
        document.getElementById("seconds").innerText = s;
    }

    if (diff < 0) {
        clearInterval(timerInterval);
        document.getElementById("timer").innerHTML = "The Event has Begun";
    }
};

const timerInterval = setInterval(updateTimer, 1000);
updateTimer();