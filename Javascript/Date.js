"use strict"

console.log(new Date())

const dateEle = document.getElementById("dateEle")
const now = new Date();
console.log(now)
console.log(new Date(2025, 6, 12));

const year = now.getFullYear();
console.log(year);
console.log(now.getFullYear());

const month = now.getMonth();
console.log(month);
const day = now.getDay();
console.log(day);

const date = now.toLocaleDateString();
console.log(date);
const time = now.toLocaleTimeString();
console.log(time);

dateEle.textContent = time;

 console.log(`Hello`)
 console.log(`Your food will be ready in 5 seconds`)
setTimeout(function () {
    console.log(`Your food is ready`)
} , 5000)

function updateTime() {
    const future = new Date();
    const current_time = future.toLocaleTimeString();
    dateEle.textContent = current_time;
    // console.log(current_time);
}
setInterval(updateTime , 1000);

const timeNow = document.getElementById("dates")
const timeUpdate = function() {
    const current_date = new Date();
    const hour = current_date.getHours();
    const mins = current_date.getMinutes();
    const secs = current_date.getSeconds();
    const actualTime = `${hour}:${mins}:${secs}`;
    // console.log(actualTime);
    timeNow.textContent = actualTime;
};
timeUpdate();

setInterval( timeUpdate, 1000)