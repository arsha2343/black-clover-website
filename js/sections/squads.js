
import { squads } from "../data/squads.js";
import { characters } from "../data/characters.js";

const squadContainer = document.querySelector(".squad-container");
const squadDetailContainer = document.querySelector(".squad-detail-container");
const searchInput = document.querySelector("#squad-search");
const sortSelect = document.querySelector("#sort-squads");

function displaySquads(squadList) {
    squadContainer.innerHTML = "";

    squadList.forEach((squad) => {
        const squadCard = document.createElement("article");
        squadCard.classList.add("squad-card");
        squadCard.dataset.id = squad.id;

        squadCard.innerHTML = `
            <img src="${squad.image}" alt="${squad.name}">
            <h3>${squad.name}</h3>
            <p>Captain: ${squad.captain}</p>
            <p>Members: ${squad.members.length}</p>
            <p>${squad.description}</p>
            <button class="view-squad-btn">View Members</button>
        `;

        squadContainer.appendChild(squadCard);
    });
}


function updateSquadDisplay() {
    const searchValue = searchInput.value.toLowerCase();

    const filteredSquads = squads.filter((squad) => {
        return squad.name.toLowerCase().includes(searchValue) ||
               squad.captain.toLowerCase().includes(searchValue);
    });

    const sortedSquads = [...filteredSquads];

    if (sortSelect.value === "asc") {
        sortedSquads.sort((a, b) => {
            return a.name.localeCompare(b.name);
        });
    }
    else if (sortSelect.value === "desc") {
        sortedSquads.sort((a, b) => {
            return b.name.localeCompare(a.name);
        });
    }

    displaySquads(sortedSquads);
}


function displaySquadDetails(squad) {
    squadContainer.style.display = "none";
    squadDetailContainer.style.display = "block";

    const squadMembers = squad.members.map((memberName) => {
        return characters.find((character) => {
            return character.name === memberName;
        });
    }).filter(Boolean);

    squadDetailContainer.innerHTML = `
        <div class="squad-detail">
            <h2>${squad.name}</h2>
            <img src="${squad.image}" alt="${squad.name}">
            <p><strong>Captain:</strong> ${squad.captain}</p>
            <p><strong>Kingdom:</strong> ${squad.kingdom}</p>
            <p>${squad.description}</p>

            <h3>Squad Members (${squadMembers.length})</h3>

            <div class="squad-members-grid">
                ${squadMembers.map((character) => `
                    <article class="squad-member-card">
                        <img src="${character.image}" alt="${character.name}">
                        <h4>${character.name}</h4>
                        <p>Magic: ${character.magic}</p>
                    </article>
                `).join("")}
            </div>

            <button class="back-to-squads">Back to Squads</button>
        </div>
    `;
}


squadContainer.addEventListener("click", (event) => {
    const clickedButton = event.target.closest(".view-squad-btn");

    if (!clickedButton) return;

    const squadCard = clickedButton.closest(".squad-card");
    const squadId = squadCard.dataset.id;

    const selectedSquad = squads.find((squad) => {
        return squad.id === squadId;
    });

    if (selectedSquad) {
        displaySquadDetails(selectedSquad);
    }
});

squadDetailContainer.addEventListener("click", (event) => {
    const backButton = event.target.closest(".back-to-squads");

    if (!backButton) return;

    squadDetailContainer.style.display = "none";
    squadContainer.style.display = "grid";
    squadDetailContainer.innerHTML = "";
});

searchInput.addEventListener("input", updateSquadDisplay);
sortSelect.addEventListener("change", updateSquadDisplay);


export function initializeSquads() {
    squadContainer.style.display = "grid";
    squadDetailContainer.style.display = "none";

    updateSquadDisplay();
}
