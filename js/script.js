
import { initializeCharacters } from "./sections/characters.js";
import { initializeSquads } from "./sections/squads.js";

initializeCharacters();
initializeSquads();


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
   if(!targetSelector) return;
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



