// speed calculator
const prompt = require('prompt-sync')();
let miles= parseInt(prompt(" Enter any Number between 1-50"));
let hours= parseInt(prompt(" Enter any Number between 1-24"));
speed= miles/hours;
console.log("The distance is " + speed + " MPH")