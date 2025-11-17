"use strict"

let age = 18;
if (age) {
    console.log(`you are ${age} years old`);
}

let password = `tygfgfhfu`
if (typeof password == "string") {
    console.log(`you can access the page`);
} else {
    console.log(`Incorrect Password`);
}

let variable = 12 * 3
let integer = 33
if (variable > integer) {
    console.log(`variable is higher with ${variable - integer}`);
}

if (1 + 1 === '2') {
    console.log(`they are same value`);
}
else {
    console.log(`they are not of the same value`);
}
let age1 = 19;

// if (typeof age === "string" || age1 === 18) { 
//     console.log(`you are an adult`);
// } else {
//     console.log(`you are a child`);
// }

if (age1 >= 0 && age1 <= 2) {
    console.log(`you are an infant`);
} else if (age1 > 2 && age1 <= 10) {
    console.log(`you are a child`);
} else if (age1 > 10 && age1 <= 17) {
    console.log(`you are an Adolescence`);
} else {
    console.log(`you are an Adult`);
}

const day = 7;
switch (day) {
    case 1:
        console.log(`it's Monday`)
        break;
    case 2:
        console.log(`It's Tuesday`)
        break;
    case 3:
        console.log(`It's Wednesday`)
        break;
    case 4:
        console.log(`It's Thursday`)
        break;
    case 5:
        console.log(`It's Friday`)
        break;
    case 6:
        console.log(`It's Saturday`)
        break;
    case 7:
        console.log(`It's Sunday`)   
        break;                  
    default:
        console.log(`Invalid day`)
        break;
}

const students = [
    "Amir",
    "Isaac",
    "Mekom",
    "Tony",
    "icon",
    "Kess",
    "Joshua",
    "David",
    "Ken",
    "Blessed",
    "Patrick",
    "Victor",
    "Kamsi",
];

console.log(students[5])
console.log(students.length);
// for (let index = 0; index < 10; index++) {
//     console.log(`Amir`);
// }

for (let index = 0; index < students.length;
    index++ ) {
        console.log(`${index + 1}: ${students[index]}`)
    }

// for(let student of students) {console.log(student)}

for (let index = 0; index < 10; index++) {
    console.log(`10`)
}

const fruit = [
    "Apple"
    "Orange"
    "Guava"
    "Pineapple"
    "Watermelon"
    "Golden melon"
    "Banana"
    "Tangerine"
    "Dragon fruit"
    
]










