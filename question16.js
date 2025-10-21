// age in dog years
const prompt = require('prompt-sync')();
let dogAge= parseInt(prompt(" Enter any Number between 1-20"));
let humanAge= dogAge * 7;
console.log("Your Dog is " + humanAge + " in human years!")