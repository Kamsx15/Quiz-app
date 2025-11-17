"use strict"

// const arrArray = [
//     "Amir",
//     "Mekom",
//     "Kess",
//     "Chosen",
//     "bright",
//     "Patrick",
//     "Tony",
//     "Kamsi",
//     "Derrick"
//     ["Microsoft", "Lenovo", [2,5,7,3,7], "Hp", "Dell"]
// ];
// console.log(arrArray)
// console.log(arrArray.at(5))
// console.log(arrArray[5])
// console.log(arrArray[0][2])
// console.log(arrArray[9][3][0])

const Kess = {
    age: 18,
    name: "Kess",
    color: "black",
    isStudent: true,
    sibilings: ["Tony", "Mekom", "Ozo"],
    introduction: function () {
        console.log(`My name is ${this.name} i am ${this.age} and i am a student `);
        console.log(this);
    },
    program() {
      console.log(`${this.name} is a programmer`);   
    },
};
Kess.introduction();
Kess.program();
console.log(Kess.sibilings);
const [firstSibiling] = Kess.sibilings;
console.log(firstSibiling);     