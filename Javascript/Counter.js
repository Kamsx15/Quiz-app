"use strict"

// const countElement = document.querySelector(".countElement");
// const decreaseBtn = document.querySelector(".dBtn");
// const Increase_btn = document.querySelector(".iBtn");
// const ResetBtn = document.getElementById(".rBtn");

// let count = 0;

// function decreasecount () {
//     count--;
//     console.log(count);
//     countElement.textContent = count;
// }
// decreaseBtn.addEventListener('click' , decreasecount)

// function rBtn () {
//     console.log(count)
//     count = 0;
//     countElement.textContent = count
// }
// ResetBtn.addEventListener (`click`, rBtn)

// function Increasecount () {
//     count++;
//     console.log(count);
//     countElement.textContent = count;
// }
// Increase_btn.addEventListener('click' ,Increasecount)


const currentYearInput = document.getElementById("yearInput");
const birthYearInput = document.getElementById("birthYearInput");
const Clickbtn = document.getElementById("Clickbtn");
const ageResult = document.getElementById("ageResult")

function calcAge() {
    let currentYear = +currentYearInput.value;
    let birthYear = +birthYearInput.value;
    let age;
    age = Math.abs(currentYear - birthYear);
    ageResult.textContent = age;
}
Clickbtn.addEventListener("click" , calcAge)


const celsius = document.getElementById("celsiusInput");
const fahrenheit = document.getElementById("fahrenheitInput");
const convertbtn = document.getElementById("convert");
const result = document.getElementById("result");


console.log(result.textContent)
function calcfahrenheit() {
    // let celsiusInput = celsius.value;
    // let answer = 0;
    // answer = (celsiusinput * 9/5) + 32
    // // const resultPlcae = document.createElement('h4')
    // // resultPlcae.textContent = answer
    // result.textContent = 'welcome'
}
convertbtn.addEventListener("click" , calcfahrenheit);

function calcelsius() {
    let fahrenheitInput = +fahrenheit.value;
    let answer;
    answer = Math.abs((fahrenheit - 32) * 5/9);
    result.textContent = answer
}
convertbtn.addEventListener(`click`, calcelsius);