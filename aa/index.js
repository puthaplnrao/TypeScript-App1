"use strict";
let name2 = "Narasimha";
const pair = ['hello', 42];
const first = pair[0];
const second = pair[1];
console.log(`${first} ${second}`);
// Error: Index out of bounds
// const third = pair[2];
let someValue = "Hello, TypeScript!";
let strLength = someValue.length;
console.log(strLength); // Outputs: 18
let greeting = "hello";
// greeting = 'Jai'; // Error
const colors = ["red", "green", "blue"];
// colors[0] = "Yellow"; // Error
let name11 = null;
if (name11 !== null) {
    let nameLength = name11.length;
    console.log(nameLength);
}
else {
    console.log("Name is null");
}
