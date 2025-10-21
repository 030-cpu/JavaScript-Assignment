// bmi (body mass index) calculator
const prompt = require('prompt-sync')();
let weight= parseInt(prompt(" Enter Your Weight in lbs"));
let height= parseInt(prompt(" Enter Your Height in inches"));
let bmi = (weight/(height*height))*703;
console.log(" Your BMI is " + bmi);

if(bmi>=30){
    console.log("Class: Obese")
}
else if(bmi>25 && bmi<=29.9){
    console.log("Class: Overweight")
}
else if(bmi>18.5 && bmi<=24.9){
    console.log("Class: Normal Weight")
}
else if(bmi<18.5){
   console.log("Class: Underweight") 
}