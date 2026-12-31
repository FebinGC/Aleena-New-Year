const backgroundMusic = document.getElementById("backgroundMusic");
const musicToggle = document.getElementById("musicToggle");
let musicEnabled = true;

function playBackgroundMusic() {
    backgroundMusic.play().then(() => {
        musicToggle.textContent = "♫ Sound off";
        musicToggle.setAttribute("aria-label", "Turn music off");
    }).catch(() => {
        musicToggle.textContent = musicEnabled ? "♫ Tap for music" : "♫ Sound on";
        musicToggle.setAttribute(
            "aria-label",
            musicEnabled ? "Tap to start music" : "Turn music on"
        );
    });
}

musicToggle.addEventListener("click", () => {
    if (musicEnabled && !backgroundMusic.paused) {
        musicEnabled = false;
        backgroundMusic.pause();
        musicToggle.textContent = "♫ Sound on";
        musicToggle.setAttribute("aria-label", "Turn music on");
        return;
    }

    musicEnabled = true;
    playBackgroundMusic();
});

document.addEventListener("pointerdown", event => {
    if (event.target.closest("#musicToggle")) {
        return;
    }

    if (musicEnabled && backgroundMusic.paused) {
        playBackgroundMusic();
    }
}, { once: true });

playBackgroundMusic();
