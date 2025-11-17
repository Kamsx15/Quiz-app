"use strict"

// console.log(Math.floor(18.5));
// console.log(Math.trunc(18.7));

// console.log(Math.floor(-12.74));
// console.log(Math.trunc(-12.74));
// console.log(Math.ceil(-12.74))

// console.log(Math.sqrt(64));
// console.log(Math.pow(3, 4));

// console.log(Math.random());

// const randomNum = Math.floor(Math.random() * 8);
// console.log(randomNum);

// const min = 10
// const max = 100
// function generator(min , max) {
    
// }
// function Multiply(a, b) {
//     return Math.floor(a*b);
// }


const changeColorBtn = document.getElementById("changeColorBtn");

function generateRandomRGBColor() {
    const r = Math.floor(Math.random() * 256);
    const g = Math.floor(Math.random() * 256);
    const b = Math.floor(Math.random() * 256);
    return `rgb(${r}, ${g}, ${b})`;
}

function setRandomBackgroundColor() {
    const randomColor = generateRandomRGBColor();
    document.body.style.backgroundColor = randomColor;
}

changeColorBtn.addEventListener(`click`, setRandomBackgroundColor);
