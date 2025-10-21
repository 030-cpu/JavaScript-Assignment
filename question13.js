// monthly savings calculator 
const prompt = require('prompt-sync')();
let jan= parseInt(prompt(" Enter any Number between 1-500"));
let feb= parseInt(prompt(" Enter any Number between 1-500"));
let mar= parseInt(prompt(" Enter any Number between 1-500"));
let apr= parseInt(prompt(" Enter any Number between 1-500"));
let may= parseInt(prompt(" Enter any Number between 1-500"));
let jun= parseInt(prompt(" Enter any Number between 1-500"));
let jul= parseInt(prompt(" Enter any Number between 1-500"));
let aug= parseInt(prompt(" Enter any Number between 1-500"));
let sep= parseInt(prompt(" Enter any Number between 1-500"));
let oct= parseInt(prompt(" Enter any Number between 1-500"));
let nov= parseInt(prompt(" Enter any Number between 1-500"));
let dec= parseInt(prompt(" Enter any Number between 1-500"));
let final= jan + feb + mar + apr + may + jun + jul + aug + sep + oct + nov + dec;
console.log("Total savings for one year is " + final)