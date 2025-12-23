/************************💻 Exercises:Day 6  *******************/
// Exercises: Level 1

const countries = ['Albania', 'Bolivia', 'Canada', 'Denmark', 'Ethiopia', 'Finland', 'Germany', 'Hungary', 'Ireland', 'Iceland', 'Japan', 'Kenya']

const webTechs = ['HTML', 'CSS', 'JavaScript', 'React', 'Redux', 'Node', 'MongoDB']

const mernStack = ['MongoDB', 'Express', 'React', 'Node']

/* 1. Iterate 0 to 10 using for loop, do the same using while and do while loop*/
//For Loop
console.log('For Loop');
for(let i = 0; i <= 10; i++){
    
    console.log(i);
}

//While loop
console.log('While loop');
let i = 0;
while(i <= 10){
    
    console.log(i)
    i++;
}

//Do while loop
 console.log('Do While Loop');
 let j = 0;
 do {
   
    console.log(j);
    j++;
 }
 while(j <= 10);

 /* 2. Iterate 10 to 0 using for loop, do the same using while and do while loop */
 console.log('For Loop');
for(let i = 10; i >=0; i--){
    
    console.log(i);
}

//While loop
console.log('While loop');
let j1 = 10;
while(j1 >= 0){
    
    console.log(j1)
    j1--;
}

//Do while loop
 console.log('Do While Loop');
 let h = 10;
 do {
   
    console.log(h);
    h--;
 }
 while(h >= 0);

 //3. Iterate 0 to n using for loop
 for (let i = 0;  i <= n; n++ ){
    console.log(i)
 }

 /**
  * 4. Write a loop that makes the following pattern using console.log():
    #
    ##
    ###
    ####
    #####
    ######
    #######
  */

let val = '#';
let result = '';
for (let i = 1; i <= 7; i++){
    result += val;
    console.log(result)
}


/*

Use loop to print the following pattern:
0 x 0 = 0
1 x 1 = 1
2 x 2 = 4
3 x 3 = 9
4 x 4 = 16
5 x 5 = 25
6 x 6 = 36
7 x 7 = 49
8 x 8 = 64
9 x 9 = 81
10 x 10 = 100
*/

for (let i = 0; i <= 10; i++){
    console.log(`${i} x ${i} = ${i * i}`)
}

/*
Using loop print the following pattern
 i    i^2   i^3
 0    0     0
 1    1     1
 2    4     8
 3    9     27
 4    16    64
 5    25    125
 6    36    216
 7    49    343
 8    64    512
 9    81    729
 10   100   1000
*/
console.log(`i\ti^2\ti^3`)
for (let i = 0; i <= 10; i++){
    let doubled = i ** 2;
    let tripled = i ** 3;
    console.log(`${i}\t${doubled}\t${tripled}`)
}

//Use for loop to iterate from 0 to 100 and print only even numbers
for (let i = 0; i <= 100; i ++){
if (i % 2 === 0){
    console.log(i)
}
}

//Use for loop to iterate from 0 to 100 and print only odd numbers
for (let i = 0; i <= 100; i ++){
if (i % 2 !== 0){
    console.log(i)
}
}

//Use for loop to iterate from 0 to 100 and print only prime numbers

for (let n = 0; n <= 100; n++) {
  if (n < 2) continue; // skip numbers less than 2
  let isPrime = true;
  for (let i = 2; i * i <= n; i++) {
    if (n % i === 0) {
      isPrime = false;
      break;
    }
  }
  if (isPrime) {
    console.log(n);
  }
}

//Use for loop to iterate from 0 to 100 and print the sum of all numbers.
let sum = 0;
for (let i = 0; i <= 100; i++){
    sum += i;
}
 console.log(`The sum of all numbers from 0 to 100 is ${sum}`);
 
 /*
 Use for loop to iterate from 0 to 100 and print the sum of all evens and the sum of all odds.

The sum of all evens from 0 to 100 is 2550. And the sum of all odds from 0 to 100
*/
let sumEven = 0;
let sumOdd = 0;
for (let i = 0; i <= 100; i++){
    if (i % 2 === 0){ 
        sumEven += i;
    } else {
        sumOdd += i;
    }
    
}
 console.log(`The sum of all evens from 0 to 100 is ${sumEven}. And the sum of all odds from 0 to 100 is ${sumOdd}`);

 /*
 Use for loop to iterate from 0 to 100 and print the sum of all evens and the sum of all odds. Print sum of evens and sum of odds as array

  [2550, 2500]
  */
 let sumEvenValue = 0;
let sumOddValue = 0;
let sumOfEvensAndOdd = []
for (let i = 0; i <= 100; i++){
    if (i % 2 === 0){ 
        sumEvenValue += i;
    } else {
        sumOddValue += i;
    }
    
}
sumOfEvensAndOdd.push(sumEvenValue, sumOddValue)
 console.log(sumOfEvensAndOdd);

 //Develop a small script which generate array of 5 random numbers
let arr = [];
for (let i = 0; i < 5; i++) {
  arr.push(Math.floor(Math.random() * 100)); // 0..99
}
console.log(arr);

//Develop a small script which generate array of 5 random numbers and the numbers must be unique
let arr2 = [];
for (let i = 0; i < 5; ) {
  let r = Math.floor(Math.random() * 100); // 0..99
  // check for duplicates
  let exists = false;
  for (let j = 0; j < arr2.length; j++) {
    if (arr2[j] === r) { exists = true; break; }
  }
  if (!exists) {
    arr2.push(r);
    i++; // only advance when we successfully add a unique number
  }
}
console.log(arr2);

/*
Develop a small script which generate a six characters random id:

5j2khz
*/

let id = '';
for (let i = 0; i < 6; i++) {
  const chars = '0123456789abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ';
  id += chars[Math.floor(Math.random() * chars.length)];
}
console.log(id);

/******** Exercises: Level 2********* */

/*** Develop a small script which generate any number of characters random id:

  fe3jo1gl124g
  xkqci4utda1lmbelpkm03rba
  *** */

  let  randomNumberCharter = '';
  let randomNumber = Number(prompt('How many character do you want for this generator?: '));
  for (let i = 0; i < randomNumber; i++){
    const chars = '0123456789abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ';
    randomNumberCharter += chars[Math.floor(Math.random() * chars.length)];
  }
  console.log(randomNumberCharter)

  /*** Write a script which generates a random hexadecimal number.

'#ee33df'
 */

let hex = '#';
const chars = '0123456789abcdef';

for (let i = 0; i < 6; i++) {
  hex += chars[Math.floor(Math.random() * 16)];
}

console.log(hex);

/***
 * Write a script which generates a random rgb color number.

rgb(240,180,80)
 */

let rgb = 'rgb(';

for (let i = 0; i < 3; i++) {
  let value = Math.floor(Math.random() * 256);
  rgb += value;

  if (i < 2) rgb += ','; 
}

rgb += ')';

console.log(rgb);

/*** Another method to accomplish the same:
 * 
 let rgbValues = [];
let rgbString = 'rgb(';

for (let i = 0; i < 3; i++) {
  rgbValues[i] = Math.floor(Math.random() * 256);
  rgbString += rgbValues[i];

  if (i < 2) {
    rgbString += ',';
  }
}

rgbString += ')';

console.log(rgbString);   // e.g. "rgb(123,45,200)"

 */

/****
 * Using the above countries array, create the following new array.

["ALBANIA", "BOLIVIA", "CANADA", "DENMARK", "ETHIOPIA", "FINLAND", "GERMANY", "HUNGARY", "IRELAND", "JAPAN", "KENYA"]
 */
const newCountry = [];
for (let country of countries){
  newCountry.push(country.toUpperCase());
}

console.log(newCountry);

/***
 * Using the above countries array, create an array for countries length'.

[7, 7, 6, 7, 8, 7, 7, 7, 7, 5, 5]
 */
let newCountryLengths = []
for (let country of countries){
  newCountryLengths.push(country.length);
}
console.log(newCountryLengths);

/**
 * Use the countries array to create the following array of arrays:

  [
  ['Albania', 'ALB', 7],
  ['Bolivia', 'BOL', 7],
  ['Canada', 'CAN', 6],
  ['Denmark', 'DEN', 7],
  ['Ethiopia', 'ETH', 8],
  ['Finland', 'FIN', 7],
  ['Germany', 'GER', 7],
  ['Hungary', 'HUN', 7],
  ['Ireland', 'IRE', 7],
  ['Iceland', 'ICE', 7],
  ['Japan', 'JAP', 5],
  ['Kenya', 'KEN', 5]
]
 */
let newArrOfCountries = [];

for (let country of countries) {
  let abb = (country[0] + country.slice(1, 3)).toUpperCase(); // ABB
  let eachCountry = [country, abb, country.length];            // ['Albania','ALB',7]
  newArrOfCountries.push(eachCountry);
}

console.log(newArrOfCountries);

/*
In above countries array, check if there is a country or countries containing the word 'land'. If there are countries containing 'land', print it as array. If there is no country containing the word 'land', print 'All these countries are without land'.

['Finland','Ireland', 'Iceland']
*/

let countryEndWithLand = [];
for (let country of countries){
  if (country.includes('land')){
    countryEndWithLand.push(country);
  }
}
console.log(countryEndWithLand);

/*
In above countries array, check if there is a country or countries end with a substring 'ia'. If there are countries end with, print it as array. If there is no country containing the word 'ai', print 'These are countries ends without ia'.

['Albania', 'Bolivia','Ethiopia']
*/

let countryEndWithIA = [];
for (let country of countries){
  if (country.includes('ia')){
    countryEndWithIA.push(country);
  }
}
console.log(countryEndWithIA);

/**
 * Using the above countries array, find the country containing the biggest number of characters.

Ethiopia
 */
let countryValue = ''
for (let country of countries){
  if (country.length >= countryValue.length){
    countryValue = country;
  }
}

console.log(countryValue);

/*
Using the above countries array, find the country containing only 5 characters.

['Japan', 'Kenya']
*/

let countryWith5Char = [];
for (let country of countries){
  if(country.length === 5){
    countryWith5Char.push(country);
  }
}

console.log(countryWith5Char)

//Find the longest word in the webTechs array
let longestWord = '';
for (let i = 0; i < webTechs.length; i++){
  if(webTechs[i].length > longestWord.length){
    longestWord = webTechs[i];
  }
}

console.log(longestWord);

/*
Use the webTechs array to create the following array of arrays:

[["HTML", 4], ["CSS", 3],["JavaScript", 10],["React", 5],["Redux", 5],["Node", 4],["MongoDB", 7]]
*/

let newWebTechs = [];
for(const webTech of webTechs){
  let eachWeb = [webTech, webTech.length];
  newWebTechs.push(eachWeb);
}

console.log(newWebTechs);

/*
An application created using MongoDB, Express, React and Node is called a MERN stack app. Create the acronym MERN by using the array mernStack
*/
const mernStack = ['MongoDB', 'Express', 'React', 'Node'];
let acronym = '';

for (let i = 0; i < mernStack.length; i++) {
  acronym += mernStack[i][0]; // take the first letter of each element
}
/* or shorter :
for (let stack of mernStack){
  acronym += stack[0];
}
  */

console.log(acronym); // MERN

//Iterate through the array, ["HTML", "CSS", "JS", "React", "Redux", "Node", "Express", "MongoDB"] using a for loop or for of loop and print out the items.
const stacks = ["HTML", "CSS", "JS", "React", "Redux", "Node", "Express", "MongoDB"];

for (let stack of stacks){
  console.log(stack);
}

/*
This is a fruit array , ['banana', 'orange', 'mango', 'lemon'] reverse the order using loop without using a reverse method.
*/
const fruits = ['banana', 'orange', 'mango', 'lemon'];
let reversed = [];
for (let i = fruits.length - 1; i >= 0; i--){
  reversed.push(fruits[i]);
}
/*  With For of Loop
const fruits = ['banana', 'orange', 'mango', 'lemon'];
let reversedFruits = [];

for (let fruit of fruits) {
  reversedFruits = [fruit, ...reversedFruits]; // add current fruit at the start
}

console.log(reversedFruits); // ['lemon', 'mango', 'orange', 'banana']

*/

console.log(reversed)

/* 
Print all the elements of array as shown below.

  const fullStack = [
    ['HTML', 'CSS', 'JS', 'React'],
    ['Node', 'Express', 'MongoDB']
  ]
````

```sh
  HTML
  CSS
  JS
  REACT
  NODE
  EXPRESS
  MONGODB
  */

  const fullStack = [
  ['HTML', 'CSS', 'JS', 'React'],
  ['Node', 'Express', 'MongoDB']
];

for (let subArray of fullStack) {
  for (let tech of subArray) {
    console.log(tech.toUpperCase());
  }
}

/*** Exercises: Level 3   
 * 
 * Copy countries array(Avoid mutation)
Arrays are mutable. Create a copy of array which does not modify the original. Sort the copied array and store in a variable sortedCountries
Sort the webTechs array and mernStack array
Extract all the countries contain the word 'land' from the countries array and print it as array
Find the country containing the hightest number of characters in the countries array
Extract all the countries contain the word 'land' from the countries array and print it as array
Extract all the countries containing only four characters from the countries array and print it as array
Extract all the countries containing two or more words from the countries array and print it as array
Reverse the countries array and capitalize each country and stored it as an array
 * *** */
// Copy countries array (avoid mutation) and sort it
let sortedCountries = [...countries].sort();
console.log(sortedCountries);
console.log(countries); // original array unchanged

// Sort webTechs and mernStack arrays

let sortedWebTechs = [...webTechs].sort();
let sortedMernStack = [...mernStack].sort();

console.log(sortedWebTechs);
console.log(sortedMernStack);

// Extract countries containing "land"
let landCountries = countries.filter(country => country.toLowerCase().includes('land'));
console.log(landCountries);

/*
Otherwise use exercise 2 we did earleier:
let countryEndWithLand = [];
for (let country of countries){
  if (country.includes('land')){
    countryEndWithLand.push(country);
  }
}
console.log(countryEndWithLand);
*/

// Country with the highest number of characters
let longestCountry = '';
for (let country of countries) {
  if (country.length > longestCountry.length) {
    longestCountry = country;
  }
}
console.log(longestCountry);


// Extract countries with only four characters
let fourCharCountries = countries.filter(country => country.length === 4);
console.log(fourCharCountries);

/*Or use this method:
let countryWith4Char = [];
for (let country of countries){
  if(country.length === 4){
    countryWith4Char.push(country);
  }
}

console.log(countryWith4Char)
*/

// Extract countries with two or more words
let multiWordCountries = countries.filter(country => country.split(' ').length >= 2);
console.log(multiWordCountries);

//Reverse countries array and capitalize each
let reversedCapitalizedCountries = [...countries].reverse().map(country => country.toUpperCase());
console.log(reversedCapitalizedCountries);
