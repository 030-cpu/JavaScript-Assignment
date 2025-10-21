// perimeter of a rectangle
const prompt = require('prompt-sync')();
let length= parseInt(prompt(" Enter any Number between 1-100"));
let width= parseInt(prompt(" Enter any Number between 1-100"));
let answer= 2 * (length + width);
console.log("The Perimeter of the Rectangle is " + answer);