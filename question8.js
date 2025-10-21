// simple interest calculator
const prompt = require('prompt-sync')();
let principle= parseInt(prompt(" Enter any Number between 1-100"));
let rate= parseInt(prompt(" Enter any Number between 1-100"));
let time= parseInt(prompt(" Enter any Number between 1-100"));
let area = (principle * rate * time)/100;
console.log( area)
