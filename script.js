// Update the footer year automatically.
document.getElementById("year").textContent = new Date().getFullYear();

// Friendly greeting on button click.
const greetings = [
    "Hello there!",
    "Welcome aboard!",
    "Deployment successful!",
    "Glad you stopped by.",
];

const button = document.getElementById("cta");
const greetingEl = document.getElementById("greeting");

button.addEventListener("click", () => {
    const message = greetings[Math.floor(Math.random() * greetings.length)];
    greetingEl.textContent = message;
});