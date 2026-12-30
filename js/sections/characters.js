
import { characters } from "../data/characters.js";


const characterContainer = document.querySelector(".character-container");
const favoritesContainer = document.querySelector(".favorites-container");
const searchInput = document.querySelector("#character-search");



const savedFavorites = JSON.parse(localStorage.getItem("favorites")) || [];

characters.forEach((character) => {
    character.favorite = savedFavorites.includes(character.name);
})

function displayCharacters(CharacterList, container){
    container.innerHTML = "";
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
    container.appendChild(characterCard);
    });
}



const sortSelect = document.querySelector("#sort-characters");
const squadFilter = document.querySelector("#squad-filter");
const magicFilter = document.querySelector("#magic-filter");

const magicTypes = characters.map((character) => {
    return character.magic;
})

const uniqueMagicTypes = new Set(magicTypes);

const allUniqueMagicTypes = Array.from(uniqueMagicTypes);

allUniqueMagicTypes.forEach((magictype) => {
    const dropdown = document.createElement("option");
    dropdown.textContent = magictype;
    dropdown.value = magictype.toLocaleLowerCase().replaceAll(" ","-");
    magicFilter.appendChild(dropdown);
})

function updateCharacterDisplay(){
    const searchValue = searchInput.value.toLowerCase();
    const filteredCharacters = characters.filter((character) =>{
        return character.name.toLocaleLowerCase().includes(searchValue) || character.magic.toLocaleLowerCase().includes(searchValue) ||character.squad.toLocaleLowerCase().includes(searchValue);
    });
    const squadFilteredCharacters = filteredCharacters.filter((character) => {
        return squadFilter.value === "all" || 
        character.squad.toLocaleLowerCase().replaceAll(" ","-").includes(squadFilter.value);
    });
    const magicFilteredCharacters = squadFilteredCharacters.filter((character) => {
        return magicFilter.value === "all" || 
        character.magic.toLocaleLowerCase().replaceAll(" ","-") === magicFilter.value;
    });


    const sortedCharacters = [...magicFilteredCharacters];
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
    displayCharacters(sortedCharacters,characterContainer);
}




export function initializeCharacters(){
    searchInput.addEventListener("input",updateCharacterDisplay);

    sortSelect.addEventListener("change",updateCharacterDisplay);

    squadFilter.addEventListener("change",updateCharacterDisplay);

    magicFilter.addEventListener("change",updateCharacterDisplay);

    characterContainer.addEventListener("click",handleFavoriteClick);
    favoritesContainer.addEventListener("click",handleFavoriteClick);

    updateCharacterDisplay();
    displayFavorites();

}


// characterContainer.addEventListener("click",function(event){
//     const favoriteButton = event.target.closest(".favorite-btn");
//     if(!favoriteButton) return;
//     const characterCard = favoriteButton.closest(".character-card");
//     const characterName = characterCard.dataset.name;
//     const selectedCharacter = characters.find((character) =>{
//     return character.name === characterName;
//     })
//     selectedCharacter.favorite = !selectedCharacter.favorite;
//     const favoriteNames = characters.filter((character) =>{
//         return character.favorite === true;
//     }).map((character) => {
//         return character.name;
//     })
//     localStorage.setItem("favorites",JSON.stringify(favoriteNames));
//    favoriteButton.textContent = selectedCharacter.favorite? "♥ Added to Favorites" : "♡ Add to Favorites";
//     displayFavorites();
// });



function displayFavorites(){
    const filteredCharacters = characters.filter((character) => {
        return character.favorite;
    })

    if(filteredCharacters.length === 0) {
        favoritesContainer.innerHTML = "<p>No favorite characters yet!</p>";
        return;
    }

    displayCharacters(filteredCharacters,favoritesContainer);
}


function handleFavoriteClick(event){
    const favoriteButton = event.target.closest(".favorite-btn");
    if(!favoriteButton) return;
    const characterCard = favoriteButton.closest(".character-card");
    const characterName = characterCard.dataset.name;
    const selectedCharacter = characters.find((character) =>{
    return character.name === characterName;
    })
    selectedCharacter.favorite = !selectedCharacter.favorite;
    const favoriteNames = characters.filter((character) =>{
        return character.favorite === true;
    }).map((character) => {
        return character.name;
    })
    localStorage.setItem("favorites",JSON.stringify(favoriteNames));
//    favoriteButton.textContent = selectedCharacter.favorite? "♥ Added to Favorites" : "♡ Add to Favorites";
    updateCharacterDisplay();
    displayFavorites();
}

