//Baisc of JS

// alert("Hellow World"); //alert pop up with the hello world
// console.log("hello World"); //logged on console

// let js = "amazing";
// if (js === "amazing") alert("Trueeeee!")

// 10 + 20 + 30 - 10; // this wilSl not log anywhere(neither on console or on UI)
// console.log(10 + 20 + 30 - 10); // this will get logged on develeoper tools console as we are asking this to do this


//Values & Variables

// let country = 'India';
// let continent = 'Asia';
// let population = "1.4 Billion"

// console.log(country);
// console.log(continent);
// console.log(population);


// Datatypes
// let isIsland = false;
let language;

// console.log(typeof country);
// console.log(typeof continent);
// console.log(typeof population);
// console.log(typeof isIsland);
// console.log(typeof language);

//Types of Varibale Declarn

// language = 'hindi';

const country = 'India';
const continent = 'Asia';
const population = "1.4 Billion";

// country = 'Luxemborug'; //Incorrect Syntax Error


//Basic Operators

// let population = "140000000000";
// console.log(population / 2);
// console.log(++population);
// popFinland = 6000000;
// console.log(population > popFinland);
// console.log(33000000 > population);
// const description = "'India is in Asia, and its 1.2 billion people speak multiple languages";

// Challenge 1
// let heightMark = 1.69;
// let massMark = 78;
// let heightJohn = 1.95;
// let massJohn = 92;

// let BMIMark, BMIJohn;

// BMIMark = massMark / (heightMark * heightMark);
// BMIJohn = massJohn / (heightJohn * heightJohn);


// console.log(BMIMark, BMIJohn);

// const markHigherBMI = BMIMark > BMIJohn;
// console.log(markHigherBMI);

//String and Template Literal

const description = `${country} is in ${continent}, and its ${population} people speak multiple languages`
console.log(description);

//If-else

const massMark = 78;
const heightMark = 1.69;
const massJohn = 92;
const heightJohn = 1.95;

const BMIMark = massMark / (heightMark * heightMark);
const BMIJohn = massJohn / (heightJohn * heightJohn);
console.log(BMIMark, BMIJohn);

/* Write your code below. Good luck! 🙂 */

// if(BMIJohn>BMIMark){
//     console.log("John's BMI is higher than Mark's!");
// } else {
//     console.log("Mark's BMI is higher than John's!");
// }

if (BMIJohn > BMIMark) {
    console.log(`John's BMI ${BMIJohn} is higher than Mark's ${BMIMark}!`);
} else {
    console.log(`Mark's BMI ${BMIMark} is higher than John's ${BMIJohn}!`);
}
