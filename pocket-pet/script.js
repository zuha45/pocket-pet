const pet = document.getElementById("pet");
const petFace = document.getElementById("pet-face");
const petMessage = document.getElementById("pet-message");

let idleTimer;
let sleepTimer;

function resetTimers() {
    clearTimeout(idleTimer);
    clearTimeout(sleepTimer);

    idleTimer = setTimeout(() => {
        petFace.src = "images/sleepy.png";
        petMessage.textContent = "Zzz... I'm getting sleepy... 😴";
    }, 10000);
}

function interactWithPet() {
    clearTimeout(idleTimer);
    clearTimeout(sleepTimer);

    petFace.src = "images/happy.png";
    petMessage.textContent = "Hehe! That tickles! ❤️";

    sleepTimer = setTimeout(() => {
        petFace.src = "images/idle.png";
        petMessage.textContent = "Hey! I'm happy you're here.";
        resetTimers();
    }, 3000);
}

pet.addEventListener("click", interactWithPet);

resetTimers();

function makePetThink() {
    clearTimeout(idleTimer);
    clearTimeout(sleepTimer);

    petFace.src = "images/thinking.png";
    petMessage.textContent = "Hmm... let me think! 🤔";

    idleTimer = setTimeout(() => {
        petFace.src = "images/idle.png";
        petMessage.textContent = "I've got so many thoughts!";
        resetTimers();
    }, 4000);
}