const burger = document.querySelector("#burger");
const menu = document.querySelector("#menu");
const bouton = document.querySelector("#theme");
const personnage = document.querySelector(".Nom");
if (burger) {
    burger.addEventListener("click", () => menu.classList.toggle("ouverte"));
}
if (bouton) {
    bouton.addEventListener("click", () => document.body.classList.toggle("light"));
    localStorage.setItem("theme");

}






const prevbtn = document.querySelector("#precedent");
const nextbtn = document.querySelector("#suivant");







let images = []
function Inittableau() {

    if (personnage.textContent == "Silver Wolf") {
        images = ["img-capacite/star-rail-sw999-atk1.gif", "img-capacite/silver-wolf-silver-wolf-lvl-999-atk2.gif", "img-capacite/silver-wolf-lvl-999-allehors999.gif", "img-capacite/silver-wolf-honkai-star-rail-ult.gif", "img-capacite/silver-wolf-silver-wolf-lvl-999-allehere.gif"];
    } else if (personnage.textContent == "Sparxie") {
        images = ["img-capacite/sparxie-skill-issue.gif", "img-capacite/sparxie-compétence.gif", "img-capacite/sparxie-honkai-spin.gif", "img-capacite/sparkle-sparxie-ult.gif"];
    } else if (personnage.textContent == "Aha") {
        images = ["img-capacite/aha-atk.webp ", "img-capacite/aha-comp.webp", "img-capacite/aha-ult.webp", "img-capacite/aha-atk.webp ", "img-capacite/aha-comp.webp" ];
    }



}

const photo = document.querySelector("#photo");
const description = ["Attaque normal", "compétence", "attaque elation", "ult"];
let index = 0;




function UpdateImage() {
    photo.src = images[index];
    photo.alt = description[index];
}


if (document.querySelector(".Nom")) {
    Inittableau()

    if (prevbtn && nextbtn) {
        prevbtn.addEventListener("click", () => {
            index = (index - 1) < 0 ? (images.length - 1) : index - 1;
            UpdateImage(index);
        });
        nextbtn.addEventListener("click", () => {
            index = (index + 1) === images.length ? 0 : index + 1;
            UpdateImage(index);
        });
    }
}

const selc = document.querySelector(".choix");
const picture = document.querySelector("#relic");

let relic = "";
let cone = "";


function Initrelic() {

    if (personnage.textContent == "Silver Wolf") {
        relic = "img-relic/illustre-magical-girl.png";
        cone = "img-relic/sw-cone.png";
    } else if (personnage.textContent == "Sparxie") {
        relic = "img-relic/illustre-magical-girl.png";
        cone = "img-relic/sparxie-cone.png";
    } else if (personnage.textContent == "Aha") {
        relic = "img-relic/actrice-des-songes.png";
        cone = "img-relic/aha-cone.png";

    }

}
function updateRelic() {
    if (selc.value == "relic") {
        picture.src = relic;
    } else if (selc.value == "cone") {
        picture.src = cone;
    }
}
if (document.querySelector(".Nom")) {
    Initrelic()
    if (selc) {
        selc.addEventListener("click", () => {
            console.log("a");
            if (personnage.textContent == "Silver Wolf") {
                relic = "img-relic/illustre-magical-girl.png";
                cone = "img-relic/sw-cone.png";
            } else if (personnage.textContent == "Sparxie") {
                relic = "img-relic/illustre-magical-girl.png";
                cone = "img-relic/sparxie-cone.png";
            } else if (personnage.textContent == "Aha") {
                relic = "img-relic/actrice-des-songes.png";
                cone = "img-relic/aha-cone.png";

            }
            updateRelic();
        })
    }
}


const slecs = document.querySelector(".choie");
const teamrecup = document.querySelector("#team");

let premium = "";
let f2p = "";


function InitTeam() {

    if (personnage.textContent == "Silver Wolf") {
        premium = "team-img/team-sw-premium.png";
        f2p = "team-img/team-sw-f2p.png";
    } else if (personnage.textContent == "Sparxie") {
        premium = "team-img/team-sparxie-premium.png";
        f2p = "team-img/team-sparxie-f2p.png";
    } else if (personnage.textContent == "Aha") {
        premium = "team-img/team-aha-premium.png";
        f2p = "team-img/team-aha-f2p.png";

    }

}
function updateTeam() {
    if (slecs.value == "premium") {
        teamrecup.src = premium;
    } else if (slecs.value == "f2p") {
        teamrecup.src = f2p;
    }
}
if (document.querySelector(".Nom")) {
    InitTeam()
    if (slecs) {
        slecs.addEventListener("click", () => {
            console.log("a");
            if (personnage.textContent == "Silver Wolf") {
                premium = "team-img/team-sw-premium.png";
                f2p = "team-img/team-sw-f2p.png";
            } else if (personnage.textContent == "Sparxie") {
                premium = "team-img/team-sparxie-premium.png";
                f2p = "team-img/team-sparxie-f2p.png";
            } else if (personnage.textContent == "Aha") {
                premium = "team-img/team-aha-premium.png";
                f2p = "team-img/team-aha-f2p.png";

            }
            updateTeam();
        })
    }
}












