// tip calculator
const prompt = require('prompt-sync')();
let billtotal= parseInt(prompt(" Enter any Number between 1-500"));
let tip= parseInt(prompt(" Enter any Number between 1-100"));
let final= billtotal * tip/100
console.log("The Total Bill is " + billtotal + " With a tip of " + final)