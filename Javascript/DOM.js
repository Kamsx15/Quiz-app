"use strict";

const welcome = document.querySelector(".wel");
const click = document.querySelector(".click") ;
const formcontainer = document.querySelector(".formcontainer");
const usernameinput = document.querySelector(".usernameinput");
const passwordinput = document.querySelector("passwordinput");
const submitbtn = document.getElementById("submitbtn");
console.log(submitbtn);
const result = document.querySelector(".result");

// click.addEventListener("click" , function () {
//     click.style.backgroundColor = "red";
//     click.style.fontSize = "2rem";
// });

click.addEventListener("click" , function () {
    welcome.textContent = "This Document Object Model (DOM)";
    welcome.style.color = "#234"
})

submitbtn.addEventListener('click' , function (event) {
    event.preventDefault();
    formcontainer.style.backgroundColor = "#6345";
    usernameinput
     ? (result.textContent = "You have successfully logged in")
     : (result.textContent = "Error");
})

