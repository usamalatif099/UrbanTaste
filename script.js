let menu = document.querySelector(".navbar");
// let menubtn = document.querySelector(".menu-btn");
let closebtn = document.querySelector("#close-icon");
let menuicon = document.querySelector("#menu-icon");    

function openmenu() {
    menu.style.right = "0";
    menuicon.style.display = "none";
    closebtn.style.display = "block";
}