const clickSound = new Audio("/sound/pop.mp3");
clickSound.preload = "auto";

export function playClick() {
    clickSound.currentTime = 0;
    clickSound.play().catch((error) => {
        console.warn("Click sound failed:", error.name);
    });
}
