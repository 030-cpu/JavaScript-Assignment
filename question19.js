// temperature converter (faranheit to celsius)
const prompt = require('prompt-sync')();
let faranheit= parseInt(prompt(" Enter any Number between -100 to 100"));
let celsius= (faranheit-32) * 5/9
console.log("The degree in celsius is " + celsius);