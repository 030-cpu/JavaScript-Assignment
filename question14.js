// pizza slice calculator
const prompt = require('prompt-sync')();
let friends= parseInt(prompt(" Enter any Number between 1-100"));
let slices= parseInt(prompt(" Enter any Number between 1-8"));
let total= friends * slices;
console.log("You need a total of " + total + " pizza slices for " + friends +  " friends");