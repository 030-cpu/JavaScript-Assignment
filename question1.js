// area of a circle
const prompt = require('prompt-sync')();
let pi= 3.14
let radius = parseInt(prompt(" Enter any Number between 1-100"));
let area= pi * (radius*radius);
console.log("The Area of the Circle is " + area);