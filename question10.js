// average three numbers
const prompt = require('prompt-sync')();
let num1= parseInt(prompt(" Enter any Number between 1-100"));
let num2= parseInt(prompt(" Enter any Number between 1-100")); 
let num3= parseInt(prompt(" Enter any Number between 1-100"));
let average= (num1 + num2 + num3)/3
console.log(average)