"use script"

function CalcAge(birthyear) {
    console.log(2025 - birthyear);
}
CalcAge(2010);

function sum(a, b) {
    console.log(a + b);
}

sum(20,13);

function subtract(a, b) {
    console.log(a - b);
}
subtract(20,13);

function multiply(a, b) {
    console.log(a * b);
}
multiply(20,13);

function divide(a, b) {
    console.log(a/b);
}
divide(20,13);

function greet(name) {
    return `Hello ${name}`;
}
console.log(greet("Amir"));

const calcvolts = function(current, resistance = 10) {
    return`${current * resistance}volts`
};

console.log(calcvolts(50));

const calccurrent = function(volts , resistance = 10) {
    return `${volts / resistance}amp`
};
console.log(calccurrent(20));

const calcresistance = function(volts , current = 10) {
    return `${volts / current}ohms`
};
console.log(calcresistance(45));

// const resistance = function (
//     volts = +prompt("Enter Volts"),
//     current = Number(prompt("Enter Current"))
// ) {
//     return `${volts / current}ohms`;
// }
// console.log(resistance())

function calculate() {
    console.log(4 + 7);
}
calculate();

// console.log(16 % 2);
// const num = +prompt(`enter a number`)

const calfahrenheit = function(celsius) {
    return `${(celsius * 9/5) + 32}F`
}
console.log(calfahrenheit(25))

const calcelsius = function(fahrenheit) {
    return `${(fahrenheit - 32) * 5/9}C`
}
console.log(calcelsius(77))

// const fahrenheit = function (
//     celsius = +prompt(`Enter temperature in Celsius`)
// ) {
//     return `${(celsius * 9/5)+ 32}F`
// }
// console.log(fahrenheit())

// const celsius = function (
//     fahrenheit = +prompt(`Enter temperature in fahrenheit`)
// ) {
//     return `${9/5 * (fahrenheit - 32)}C`
// }
// console.log(celsius())

function greet(Name) {
    return `${Name} is 15`
}
console.log(greet(`Kamsi`))

let score = 10
function display() {
    return (score++)
}
display()
console.log(display())

let num = 2
function show() {
    console.log(`function called ${num++} times`)
}
show()
console.log(show())

let man = 0;
function add() {
    console.log(`function is called ${man++} times`);
}

const callback = function (callback) {
    return callback
};

callback(add())
callback(add())
callback(add())

const down = (num) => {
    console.log(`Hello ${num}`);
}
down("Tony") 


