// volume of a cylinder
const prompt = require('prompt-sync')();
let pi = 3.14;
let radius =  parseInt(prompt(" Enter any Number between 1-100"));
let height =  parseInt(prompt(" Enter any Number between 1-100"));
let volume = pi * (radius * radius) * height;
console.log(volume)
