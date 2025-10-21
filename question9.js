// hours to minutes to seconds converter
const prompt = require('prompt-sync')();
let hour= parseInt(prompt(" Enter any Number between 1-100"));
let min= hour * 60;
let seconds= hour * 3600;
console.log("Hours " + hour  + " Minutes " + min + " Seconds " + seconds)