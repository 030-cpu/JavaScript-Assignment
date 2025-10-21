// shopping discount calculator
const prompt = require('prompt-sync')();
let original= parseInt(prompt(" Enter any Number between 1-100"));
let discount= parseInt(prompt(" Enter any Number between 1-100"));
let final = original * discount/100;
let finalPrice= original - final;
console.log("The Final Price with a discount is "+ finalPrice);
