// temperature converter (celcluis to farenheit)
const prompt = require('prompt-sync')();
let celsius = parseInt(prompt(" Enter any Number between -100 to 100"));
let farenheit = parseFloat((celsius * 9/5) + 32);
console.log("The degree in faranheit is " + farenheit);
