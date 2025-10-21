// movie duration converter
const prompt = require('prompt-sync')();
let totalMin= parseInt(prompt(" Enter any Number between 1-300"));
let hours = parseInt(totalMin/60);
let minutes= totalMin % 60;
console.log( hours + " Hours " + minutes + " Minutes")
