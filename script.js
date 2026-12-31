const newYearDate = new Date(
    2027, 0, 1, 0, 0, 0
).getTime();

const elements = {
    days: document.getElementById("days"),
    hours: document.getElementById("hours"),
    minutes: document.getElementById("minutes"),
    seconds: document.getElementById("seconds"),
    gift: document.getElementById("gift"),
    waitingText: document.getElementById("waitingText"),
    tap: document.querySelector(".tap")
};

let isUnlocked = false;
let countdownInterval;

// COUNTDOWN FUNCTION

function updateCountdown() {

    const now = Date.now();

    const difference = newYearDate - now;

    if (difference <= 0) {
        elements.days.textContent = "00";
        elements.hours.textContent = "00";
        elements.minutes.textContent = "00";
        elements.seconds.textContent = "00";
        elements.gift.classList.remove("locked");
        elements.gift.classList.add("unlocked");
        elements.gift.setAttribute("tabindex", "0");
        elements.gift.setAttribute("aria-disabled", "false");
        elements.waitingText.textContent = "Your surprise is ready! 🎁";
        elements.tap.textContent = "TAP THE GIFT TO OPEN YOUR SURPRISE ❤️";
        isUnlocked = true;
        window.clearInterval(countdownInterval);
        return;
    }


    // CALCULATE TIME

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


    // DISPLAY COUNTDOWN

    elements.days.textContent =
        String(days).padStart(2, "0");

    elements.hours.textContent =
        String(hours).padStart(2, "0");

    elements.minutes.textContent =
        String(minutes).padStart(2, "0");

    elements.seconds.textContent =
        String(seconds).padStart(2, "0");

}


// START COUNTDOWN

updateCountdown();

if (!isUnlocked) {
    countdownInterval = window.setInterval(updateCountdown, 1000);
}

elements.gift.addEventListener("click", () => {
    if (isUnlocked) {
        window.location.replace("surprise.html");
    }
});

elements.gift.addEventListener("keydown", event => {
    if (isUnlocked && (event.key === "Enter" || event.key === " ")) {
        event.preventDefault();
        window.location.replace("surprise.html");
    }
});