
const calendar = document.getElementById("calendar");

for (let i = 1; i <= 24; i++) {
    const door = document.createElement("button");

    door.className = "door";
    door.textContent = i;

    door.addEventListener("click", function () {
        alert("Du åpnet luke " + i + "! 🎄");
    });

    calendar.appendChild(door);
}
