const burger = document.querySelector("#burger");
const menu = document.querySelector("#menu");
const bouton = document.querySelector("#theme");
if (burger){
burger.addEventListener("click", () => menu.classList.toggle("ouverte"));
}
if (bouton){
bouton.addEventListener("click", () => document.body.classList.toggle("light"));
localStorage.setItem("theme");

}




const photo = document.querySelector("#photo");
const images = ["img-capacite/star-rail-sw999-atk1.gif", "img-capacite/silver-wolf-silver-wolf-lvl-999-atk2.gif", "/img-capacite/silver-wolf-lvl-999-allehors999.gif","img-capacite/silver-wolf-honkai-star-rail-ult.gif","img-capacite/silver-wolf-silver-wolf-lvl-999-allehere.gif"];
const description = ["Montagne", "Mer", "Forêt"];
let index = 0;

const prevbtn = document.querySelector("#precedent");
const nextbtn = document.querySelector("#suivant");

if (prevbtn &&nextbtn)
prevbtn.addEventListener("click", () => {
    index = (index - 1) < 0 ? (images.length - 1) : index - 1;
    UpdateImage(index);
});
nextbtn.addEventListener("click", () => {
    index = (index + 1) === images.length ? 0 : index + 1;
    UpdateImage(index);
});

function UpdateImage() {
    photo.src = images[index];
    photo.alt = description[index];
}


















