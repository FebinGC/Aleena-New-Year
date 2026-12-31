const welcomeSplash = document.getElementById("welcomeSplash");

window.setTimeout(() => {
    welcomeSplash.classList.add("is-hidden");
    window.setTimeout(() => welcomeSplash.remove(), 850);
}, 4200);
