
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
        image: "assets/images/asta.jpeg"
    },
    {
        name: "Yuno",
        magic: "Wind Magic",
        squad: "Golden Dawn",
        image: "assets/images/yuno.jpeg"
    },
    {
        name: "Noelle Silva",
        magic: "Water Magic",
        squad: "Black Bulls",
        image: "assets/images/noelle.jpeg"
    },
    {
        name: "Luck Voltia",
        magic: "Lightning Magic",
        squad: "Black Bulls",
        image: "assets/images/luck.jpeg"
    },
    {
        name: "Magna Swing",
        magic: "Fire Magic",
        squad: "Black Bulls",
        image: "assets/images/magna.jpeg"
    },
    {
        name: "Nacht Faust",
        magic: "Shadow Magic",
        squad: "Black Bulls",
        image: "assets/images/nacht.jpeg"
    },
    {
        name: "Vanessa Enoteca ",
        magic: "Thread Magic",
        squad: "Black Bulls",
        image: "assets/images/vanessa.jpeg"
    },
    {
        name: "Finral Roulacase",
        magic: "Spatial Magic",
        squad: "Black Bulls",
        image: "assets/images/finral.jpeg"
    },
    {
        name: "Henry Legolant",
        magic: "Recombination Magic",
        squad: "Black Bulls",
        image: "assets/images/henry.jpeg"
    },
    {
        name: "Secre Swallowtail",
        magic: "Sealing Magic",
        squad: "Black Bulls",
        image: "assets/images/secre.jpeg"
    },
    {
        name: "Charmy Pappitson",
        magic: "Cotton and Food Magic",
        squad: "Black Bulls",
        image: "assets/images/charmy.jpeg"
    },
    {
        name: "Zora Ideale",
        magic: "Trap Magic",
        squad: "Black Bulls",
        image: "assets/images/zora.jpeg"
    },
    {
        name: "Gordon Agrippa",
        magic: "Poison Magic",
        squad: "Black Bulls",
        image: "assets/images/gordon.jpeg"
    },
    {
        name: "Gauche Adlai",
        magic: "Mirror Magic",
        squad: "Black Bulls",
        image: "assets/images/gauche.jpeg"
    },
    {
        name: "Grey",
        magic: "Transformation Magic",
        squad: "Black Bulls",
        image: "assets/images/grey.jpeg"
    }
];

const characterContainer = document.querySelector(".character-container");
const searchInput = document.querySelector("#character-search");

searchInput.addEventListener("input",function(){
   
   const searchValue = searchInput.value.toLowerCase();
    const filteredCharacters = characters.filter((character) => {
        return character.name.toLowerCase().includes(searchValue);
    });
    characterContainer.innerHTML = "";
    filteredCharacters.forEach((character) => {
    const characterCard = document.createElement("div");
    characterCard.innerHTML = `
    <img src="${character.image}" alt="${character.name}">
    <h3>${character.name}</h3>
    <p>Magic: ${character.magic}</p>
    <p>Squad: ${character.squad}</p>
    `;
    characterContainer.appendChild(characterCard);
    });
});

 characters.forEach((character) =>{
        const characterCard = document.createElement("div");
        characterCard.innerHTML =  `
    <img src="${character.image}" alt="${character.name}">
    <h3>${character.name}</h3>
    <p>Magic: ${character.magic}</p>
    <p>Squad: ${character.squad}</p>
    `;
    characterContainer.appendChild(characterCard);
    })



