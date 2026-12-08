const burger = document.querySelector("#burger");
const menu = document.querySelector("#menu");
const bouton = document.querySelector("#theme");




bouton.addEventListener("click", () => document.body.classList.toggle("light"));
localStorage.setItem("theme")
burger.addEventListener("click", () => menu.classList.toggle("ouverte"));