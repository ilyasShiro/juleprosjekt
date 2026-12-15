
const calendar = document.getElementById("calendar");
const popup = document.getElementById("popup");
const popupTitle = document.getElementById("popup-title");
const popupText = document.getElementById("popup-text");
const close = document.getElementById("close");

// Hent lagrede luker
let openedDoors = JSON.parse(localStorage.getItem("openedDoors")) || [];

const christmasContent = [
    "Hva heter julenissen på engelsk? 🎅",
    "Hva er favorittmaten til mange nordmenn i jula?",
    "Hvor mange reinsdyr har julenissen ifølge den kjente historien?",
    "Hvorfor liker snømenn vinteren?",
    "Hva heter reinsdyret med den røde nesen?",
    "Hva får du hvis du krysser en snømann og en vampyr?",
    "Hvilken dato er julaften?",
    "Hva pynter vi juletreet med?",
    "Hva heter julenissen sin kone?",
    "Hvor bor julenissen ifølge tradisjonen?",
    "Hva slags dyr trekker sleden til julenissen?",
    "Hva heter den kjente julefilmen med Kevin?",
    "Hva er vanlig å spise på julaften?",
    "Hvilken farge har nissens klær?",
    "Hva legger vi ofte under juletreet?",
    "Hva heter snømannen i Frost?",
    "Hva bruker vi til å pakke inn julegaver?",
    "Hvilken måned feirer vi jul?",
    "Hva heter sangen om en bjelle som ringer?",
    "Hva lager man ofte av pepperkakedeig?",
    "Hvilken dag kommer etter julaften?",
    "Hva henger vi ofte på døra til jul?",
    "Hva sier julenissen når han ler?",
    "God jul! 🎄 Du har åpnet alle lukene!"
];

// Lag kalenderen
for (let i = 1; i <= 24; i++) {
    const door = document.createElement("button");

    door.className = "door";
    door.textContent = i;

    // Sjekk om luken allerede er åpnet
    if (openedDoors.includes(i)) {
        door.classList.add("opened");
    }

    door.addEventListener("click", function () {

        // Lagre åpnet luke
        if (!openedDoors.includes(i)) {
            openedDoors.push(i);
            localStorage.setItem("openedDoors", JSON.stringify(openedDoors));
        }

        door.classList.add("opened");

        popupTitle.textContent = "Luke " + i;
        popupText.textContent = christmasContent[i - 1];
        popup.style.display = "flex";
    });

    calendar.appendChild(door);
}

// Lukk popup
close.addEventListener("click", function () {
    popup.style.display = "none";
});

popup.addEventListener("click", function (event) {
    if (event.target === popup) {
        popup.style.display = "none";
    }
});
