
const button = document.querySelector("#explore-btn");
const archiveSection = document.querySelector(".archive-section");
button.addEventListener("click",function(event){
    archiveSection.scrollIntoView({behavior: "smooth", block: "start"});
    archiveSection.classList.add("archive-highlight");
    setTimeout(() => {
    archiveSection.classList.remove("archive-highlight");
},2000);
});

// const archiveCards = document.querySelectorAll(".archive-section .archive-grid article");
// archiveCards.forEach((card) => {
//     card.addEventListener("click",function(event) {
//         console.log(event.target);
//         console.log(event.currentTarget);
//         archiveCards.forEach((otherCard) => {
//             otherCard.classList.remove("archive-highlight");
//         });
//         this.classList.add("archive-highlight");
//     });
// });


// const archiveGrid = document.querySelector(".archive-grid");
// const archiveCard2 = document.querySelector(".characters");
// archiveGrid.addEventListener("click", function() {
//     console.log("Archive grid clicked");
// });
// archiveCard2.addEventListener("click", function(event) {
//     console.log("Archive card clicked");
//     event.stopPropagation();
// });


const archiveGrid = document.querySelector(".archive-grid");
const archiveCards = document.querySelectorAll(".archive-section .archive-grid article");

    archiveGrid.addEventListener("click",function(event) {
        const clickedCard = event.target.closest("article");
        if(!clickedCard) return;
        archiveCards.forEach((otherCard) => {
            otherCard.classList.remove("archive-highlight");
        });
        clickedCard.classList.add("archive-highlight");
    });


// const characterButton = document.querySelector(".characters button");
// const characterSection = document.querySelector("#characters-page");
// characterButton.addEventListener("click",function(event){
//     characterSection.style.display = "block";
//     characterSection.scrollIntoView({behavior: "smooth", block: "start"});
// });

const sections = {
    characters: "#characters-page",
    "magic-squads": "#squads-page",
    grimoires: "#grimoires-page",
    "kingdom-lore": "#lore-page"
};
const allSections = document.querySelectorAll(".archive-detail-section");

archiveGrid.addEventListener("click",function(event){
    const clickedButton = event.target.closest("button");
    if (!clickedButton) return;
    const clickedCard = clickedButton.closest("article");
    const cardType = clickedCard.classList[0];
   const targetSelector = sections[cardType];
   const targetSection = document.querySelector(targetSelector);
   if(!targetSection) return;
   allSections.forEach((section) =>{
    section.style.display = "none";
   });
   targetSection.style.display = "block";
   targetSection.scrollIntoView({behavior: "smooth", block: "start"});
})


// const backButton = document.querySelectorAll(".archive-detail-section .back-to-archive");
// backButton.forEach((button) =>{
//     button.addEventListener("click",function(event){
//     archiveSection.scrollIntoView({behavior: "smooth", block: "start"});
// });
// });
const main = document.querySelector("main");
main.addEventListener("click",function(event) {
    const backButton = event.target.closest(".back-to-archive");
    if(!backButton) return;
    allSections.forEach((section) =>{
        section.style.display = "none";
    })
    archiveSection.scrollIntoView({behavior: "smooth", block: "start"});
})



const characters = [
    {
        name: "Asta",
        magic: "Anti-magic",
        squad: "Black Bulls",
        image: "assets/images/asta.jpeg",
        favorite: false
    },
    {
        name: "Yuno",
        magic: "Wind Magic",
        squad: "Golden Dawn",
        image: "assets/images/yuno.jpeg",
        favorite: false
    },
    {
        name: "Noelle Silva",
        magic: "Water Magic",
        squad: "Black Bulls",
        image: "assets/images/noelle.jpeg",
        favorite: false
    },
    {
        name: "Luck Voltia",
        magic: "Lightning Magic",
        squad: "Black Bulls",
        image: "assets/images/luck.jpeg",
        favorite: false
    },
    {
        name: "Magna Swing",
        magic: "Fire Magic",
        squad: "Black Bulls",
        image: "assets/images/magna.jpeg",
        favorite: false
    },
    {
        name: "Nacht Faust",
        magic: "Shadow Magic",
        squad: "Black Bulls",
        image: "assets/images/nacht.jpeg",
        favorite: false
    },
    {
        name: "Vanessa Enoteca ",
        magic: "Thread Magic",
        squad: "Black Bulls",
        image: "assets/images/vanessa.jpeg",
        favorite: false
    },
    {
        name: "Finral Roulacase",
        magic: "Spatial Magic",
        squad: "Black Bulls",
        image: "assets/images/finral.jpeg",
        favorite: false
    },
    {
        name: "Henry Legolant",
        magic: "Recombination Magic",
        squad: "Black Bulls",
        image: "assets/images/henry.jpeg",
        favorite: false
    },
    {
        name: "Secre Swallowtail",
        magic: "Sealing Magic",
        squad: "Black Bulls",
        image: "assets/images/secre.jpeg",
        favorite: false
    },
    {
        name: "Charmy Pappitson",
        magic: "Cotton and Food Magic",
        squad: "Black Bulls",
        image: "assets/images/charmy.jpeg",
        favorite: false
    },
    {
        name: "Zora Ideale",
        magic: "Trap Magic",
        squad: "Black Bulls",
        image: "assets/images/zora.jpeg",
        favorite: false
    },
    {
        name: "Gordon Agrippa",
        magic: "Poison Magic",
        squad: "Black Bulls",
        image: "assets/images/gordon.jpeg",
        favorite: false
    },
    {
        name: "Gauche Adlai",
        magic: "Mirror Magic",
        squad: "Black Bulls",
        image: "assets/images/gauche.jpeg",
        favorite: false
    },
    {
        name: "Grey",
        magic: "Transformation Magic",
        squad: "Black Bulls",
        image: "assets/images/grey.jpeg",
        favorite: false
    },
    {
        name: "Yami Sukehiro",
        magic: "Dark Magic",
        squad: "Black Bulls",
        image: "assets/images/grey.jpeg",
        favorite: false
    },
    {
        name: "William Vangeance",
        magic: "World Tree Magic",
        squad: "Golden Dawn",
        image: "assets/images/grey.jpeg",
        favorite: false
    },
    {
        name: "Langris Vaude",
        magic: "Spatial Magic",
        squad: "Golden Dawn",
        image: "assets/images/grey.jpeg",
        favorite: false
    },
    {
        name: "Klaus Lunettes",
        magic: "Steel Magic",
        squad: "Golden Dawn",
        image: "assets/images/grey.jpeg",
        favorite: false
    },
    {
        name: "Mimosa Vermillion",
        magic: "Plant Magic",
        squad: "Golden Dawn",
        image: "assets/images/grey.jpeg",
        favorite: false
    },
    {
        name: "Fuegoleon Vermillion",
        magic: "fire Magic",
        squad: "Crimson Lion Kings",
        image: "assets/images/grey.jpeg",
        favorite: false
    },
    {
        name: "Mereoleona Vermillion",
        magic: "fire Magic",
        squad: "Crimson Lion Kings",
        image: "assets/images/grey.jpeg",
        favorite: false
    },
    {
        name: "Nozel Silva",
        magic: "Mercury Magic",
        squad: "Silver Eagles",
        image: "assets/images/grey.jpeg",
        favorite: false
    },
    {
        name: "Charlotte Roselei",
        magic: "Briar Magic",
        squad: "Blue Rose Knights",
        image: "assets/images/grey.jpeg",
        favorite: false
    },
    {
        name: "Jack the Ripper",
        magic: "Slash Magic",
        squad: "Green Praying Mantises",
        image: "assets/images/grey.jpeg",
        favorite: false
    },
    {
        name: "Dorothy Unsworth",
        magic: "Dream Magic",
        squad: "Coral Peacocks",
        image: "assets/images/grey.jpeg",
        favorite: false
    },
    {
        name: "Rill Boismortier",
        magic: "Transformation Magic",
        squad: "Black Bulls",
        image: "assets/images/grey.jpeg",
        favorite: false
    },
    {
        name: "kaiser Granvorka",
        magic: "Vortex Magic",
        squad: "Purple Orcars",
        image: "assets/images/grey.jpeg",
        favorite: false
    },
    {
        name: "Gueldre Poizot",
        magic: "Permeation Magic",
        squad: "Purple Orcars",
        image: "assets/images/grey.jpeg",
        favorite: false
    },
    {
        name: "Solid Silva",
        magic: "Water Magic",
        squad: "Silver Eaglex",
        image: "assets/images/grey.jpeg",
        favorite: false
    },
    {
        name: "Nebra Silva",
        magic: "Mist Magic",
        squad: "Silver Eaglex",
        image: "assets/images/grey.jpeg",
        favorite: false
    },
    {
        name: "Leopold Vermillion",
        magic: "Fire Magic",
        squad: "Crimson Lion Kings",
        image: "assets/images/grey.jpeg",
        favorite: false
    },
    {
        name: "Sekke Bronzazza",
        magic: "Bronze Magic",
        squad: "Green Praying Mantises",
        image: "assets/images/grey.jpeg",
        favorite: false
    },
    {
        name: "Sol Marron",
        magic: "Earth Magic",
        squad: "Blue Rose Knights",
        image: "assets/images/grey.jpeg",
        favorite: false
    }

];

const characterContainer = document.querySelector(".character-container");
const searchInput = document.querySelector("#character-search");


function displayCharacters(CharacterList){
    characterContainer.innerHTML = "";
    CharacterList.forEach((character) =>{
        const characterCard = document.createElement("div");
        characterCard.classList.add("character-card");
        characterCard.dataset.name = character.name;
        characterCard.innerHTML =  `
    <img src="${character.image}" alt="${character.name}">
    <h3>${character.name}</h3>
    <p>Magic: ${character.magic}</p>
    <p>Squad: ${character.squad}</p>
    <button class="favorite-btn">    ${character.favorite ? "♥ Added to Favorites" : "♡ Add to Favorites"} </button>
    `;
    characterContainer.appendChild(characterCard);
    });
}



const sortSelect = document.querySelector("#sort-characters");

function updateCharacterDisplay(){
    const searchValue = searchInput.value.toLowerCase();
    const filteredCharacters = characters.filter((character) =>{
        return character.name.toLocaleLowerCase().includes(searchValue) || character.magic.toLocaleLowerCase().includes(searchValue) ||character.squad.toLocaleLowerCase().includes(searchValue);
    });
    const sortedCharacters = [...filteredCharacters];
    if(sortSelect.value === "asc"){
        sortedCharacters.sort((a,b) => {
            return a.name.localeCompare(b.name);
        });
    }
    else if(sortSelect.value === "desc"){
        sortedCharacters.sort((a,b) => {
            return b.name.localeCompare(a.name);
        });
    }
    displayCharacters(sortedCharacters);
}

searchInput.addEventListener("input",updateCharacterDisplay);

sortSelect.addEventListener("change",updateCharacterDisplay);

updateCharacterDisplay();


characterContainer.addEventListener("click",function(event){
    const favoriteButton = event.target.closest(".favorite-btn");
    if(!favoriteButton) return;
    const characterCard = favoriteButton.closest(".character-card");
    const characterName = characterCard.dataset.name;
    const selectedCharacter = characters.find((character) =>{
    return character.name === characterName;
    })
    selectedCharacter.favorite = !selectedCharacter.favorite;
   favoriteButton.textContent = selectedCharacter.favorite
    ? "♥ Added to Favorites"
    : "♡ Add to Favorites";
});

