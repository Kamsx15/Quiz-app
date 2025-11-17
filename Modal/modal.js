"use strict"

const body = document.querySelector(".body")
const inputText = document.querySelector(".inputText");
const enterBtn = document.querySelector(".enterBtn");

function addText() {
    const text = document.createElement("h3");
    text.textContent = inputText.value; 
    inputText.value = "";
    body.appendChild(text)
}
enterBtn.addEventListener("click" , addText);