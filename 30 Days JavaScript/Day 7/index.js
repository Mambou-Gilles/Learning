/*********Exercises: Level 1 ******** */
/**
 * 1. Declare a function fullName and it print out your full name.
   2. Declare a function fullName and now it takes firstName, lastName as a parameter and it returns your full - name.
 */

function fullName(firstName, lastName){
    return 'first-name: '+ firstName + ' last-name: ' + lastName;
}
console.log(fullName('Elie', 'Mambou'));

// 3. Declare a function addNumbers and it takes two two parameters and it returns sum.
function addNumbers(num1, num2){
    return num1 + num2
}
console.log(addNumbers(5,7));

// 4. An area of a rectangle is calculated as follows: area = length x width. Write a function which calculates areaOfRectangle.
function areaOfRectangle(len, wid){
    let result = len * wid
    return result;
}
console.log(areaOfRectangle(3, 5));

// 5. A perimeter of a rectangle is calculated as follows: perimeter= 2x(length + width). Write a function which calculates perimeterOfRectangle.
function perimeterOfRectangle(len, wid){
    return 2 * (len + wid);
}
console.log(perimeterOfRectangle(4, 5));

// 6. A volume of a rectangular prism is calculated as follows: volume = length x width x height. Write a function which calculates volumeOfRectPrism.
function volumeOfRectPrism(len, wid, hei){
    return len * wid * hei;
}
console.log(volumeOfRectPrism(3, 4, 5));

// 7. Area of a circle is calculated as follows: area = π x r x r. Write a function which calculates areaOfCircle
function areaOfCircle(rad){
    return 3.14 * rad * rad * rad;
}

console.log(areaOfCircle(5));

// 8. Circumference of a circle is calculated as follows: circumference = 2πr. Write a function which calculates circumOfCircle
function circumOfCircle(rad){
    return 2 * 3.14 * rad
}
console.log(circumOfCircle(3))

// 9. Density of a substance is calculated as follows:density= mass/volume. Write a function which calculates density.
function density(mass, vol){
    return mass / vol
}
console.log(density(34, 10));

// 10. Speed is calculated by dividing the total distance covered by a moving object divided by the total amount of time taken. Write a function which calculates a speed of a moving object, speed.
function speed(distance, time) {
    return distance / time
}

console.log(speed(1000, 2));

// 11. Weight of a substance is calculated as follows: weight = mass x gravity. Write a function which calculates weight.
function weight(mass, gravity){
    return mass * gravity
 }
console.log(weight(67, 9.8));

// 12. Temperature in oC can be converted to oF using this formula: oF = (oC x 9/5) + 32. Write a function which convert oC to oF convertCelsiusToFahrenheit.
function convertCelsiusToFahrenheit(celsius){
    return (celcius * 9 / 5) + 32
}

console.log(50)

/*
    12. Body mass index(BMI) is calculated as follows: bmi = weight in Kg / (height x height) in m2. Write a function which calculates bmi. 
    BMI is used to broadly define different weight groups in adults 20 years old or older.Check if a person is underweight, normal, overweight or obese based the information given below.

The same groups apply to both men and women.
Underweight: BMI is less than 18.5
Normal weight: BMI is 18.5 to 24.9
Overweight: BMI is 25 to 29.9
Obese: BMI is 30 or more
*/

function calculateBMI(weight, height){
    //Prevent division by zero or invalid inputs.
    if (weight <= 0 || height <= 0) {
    return "Please enter valid weight and height values.";
  }

    let bmi = weight / (height * height);
    //round the bmi value to 1 deciaml
    bmi = bmi.toFixed(1);
    if (bmi < 18.5){
        return `You are underweight with a BMI of ${bmi}`;
    } else if (bmi >= 18.5 && bmi < 24.9) {             //or simply use this 'else if (bmi < 25) {'
        return `You have a normal weight with a BMIof ${bmi}`;
    } else if (bmi >= 25 && bmi < 29.9){                //or use this condition directly 'else if (bmi < 30) {'
        return `You are overweight with a BMI of ${bmi}`;
    } else {
        return `You are obese with a BMI of ${bmi}`
    }
}
console.log('Body Mass Index (BMI) calculator')
const weight = Number(prompt('Enter your weight: '));
const height = Number(prompt('Type your height: '))

console.log(calculateBMI(weight, height));

//14. Write a function called checkSeason, it takes a month parameter and returns the season:Autumn, Winter, Spring or Summer.
function checkSeason(month) {
  if (!month) {
    return "Invalid month";
  } else {
    month = month.toLowerCase().trim();

    switch (month) {
      case "march":
      case "april":
      case "may":
        return "Spring";

      case "june":
      case "july":
      case "august":
        return "Summer";

      case "september":
      case "october":
      case "november":
        return "Autumn";

      case "december":
      case "january":
      case "february":
        return "Winter";

      default:
        return "Please enter a valid month name";
    }
  }
}

const input = prompt("Type a month:");
console.log(checkSeason(input));

/*
    15. Math.max returns its largest argument. Write a function findMax that takes three arguments and returns their maximum with out using Math.max method.

    console.log(findMax(0, 10, 5))
    10
    console.log(findMax(0, -10, -2))
    0
*/

function findMax(a, b, c){
    if (a >= b && a>= c){
        return a;
    } else if (b >= a && b >= c){
        return b;
    } else {
        return c;
    }
}

console.log(findMax(0, 10, 5));
console.log(findMax(0, -10, -5));

/*  2nd solution:
function findMax(a, b, c) {
  let max = a;

  if (b > max) {
    max = b;
  }

  if (c > max) {
    max = c;
  }

  return max;
}
  */

/********* Exercises: Level 2********* */
// 1. Linear equation is calculated as follows: ax + by + c = 0. Write a function which calculates value of a linear equation, solveLinEquation.
/*
The most common approach is to solve for y:
        by = -ax - c
        y = (-ax -c) / b

	​

*/
function solveLinEquation(a, b, c, x) {
  if (b === 0) {
    return "Cannot solve for y when b is 0";
  }

  return `y = (-a * x - c) / b`;
}
console.log(solveLinEquation(2, 3, -6, 1)); 
/*
Second solution:
function solveLinEquation(a, b, c) {
  if (b === 0) {
    return "y cannot be expressed when b = 0";
  }
  return `y = (-${a}x - ${c}) / ${b}`;
}
*/


/* 
2. Quadratic equation is calculated as follows: ax2 + bx + c = 0. Write a function which calculates value or values of a quadratic equation, solveQuadEquation.

console.log(solveQuadratic()) // {0}
console.log(solveQuadratic(1, 4, 4)) // {-2}
console.log(solveQuadratic(1, -1, -2)) // {2, -1}
console.log(solveQuadratic(1, 7, 12)) // {-3, -4}
console.log(solveQuadratic(1, 0, -4)) //{2, -2}
console.log(solveQuadratic(1, -1, 0)) //{1, 0}

The solutions are found using the quadratic formula: x = (-b +- √(b **2  - (4ac)) / 2a)
Where the discriminant is: D = b*b - 4*a*c

*/

function solveQuadratic(a = 0, b = 0, c = 0) {
  // If no equation is provided
  if (a === 0 && b === 0 && c === 0) {
    return "{0}";
  }

  const discriminant = b * b - 4 * a * c;

  if (discriminant < 0) {
    return "{}"; // no real roots
  }

  if (discriminant === 0) {
    const x = -b / (2 * a);
    return `{${x}}`;
  }

  const sqrtD = Math.sqrt(discriminant);
  const x1 = (-b + sqrtD) / (2 * a);
  const x2 = (-b - sqrtD) / (2 * a);

  return `{${x1}, ${x2}}`;
}

console.log(solveQuadratic());             // {0}
console.log(solveQuadratic(1, 4, 4));      // {-2}
console.log(solveQuadratic(1, -1, -2));    // {2, -1}
console.log(solveQuadratic(1, 7, 12));     // {-3, -4}
console.log(solveQuadratic(1, 0, -4));     // {2, -2}
console.log(solveQuadratic(1, -1, 0)); 

//3. Declare a function name printArray. It takes array as a parameter and it prints out each value of the array.

function printArray(arr){
    for (let i = 0; i <= arr.length; i++){
        console.log(arr[i])
    }
}
printArray([1,2,3,4,5,6])

/*
 ***** Other solution:******
 function printArray(arr) {
  arr.forEach(value => console.log(value));
}

*** Alternate solution ***
function printArray(arr) {
  for (let val of arr) {
    console.log(val);
  }
}
*/


/*
    4. Write a function name showDateTime which shows time in this format: 08/01/2020 04:08 using the Date object.

    showDateTime()
    08/01/2020 04:08
*/
function showDateTime() {
  const now = new Date();

  // Get date components
  const day = String(now.getDate()).padStart(2, '0');      // 1 → "01"
  const month = String(now.getMonth() + 1).padStart(2, '0'); // Months are 0-indexed
  const year = now.getFullYear();

  // Get time components
  const hours = String(now.getHours()).padStart(2, '0');
  const minutes = String(now.getMinutes()).padStart(2, '0');

  // Format string
  const dateTime = `${day}/${month}/${year} ${hours}:${minutes}`;

  return dateTime;
}

console.log(showDateTime());

/*
**** Alternate SOlution:***
function showDateTime() {
  const now = new Date();
  return now.toLocaleString('en-GB', {
    day: '2-digit',
    month: '2-digit',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
    hour12: false
  }).replace(',', '');
}

console.log(showDateTime());
*/

/*
5. Declare a function name swapValues. This function swaps value of x to y.

swapValues(3, 4) // x => 4, y=>3
swapValues(4, 5) // x = 5, y = 4
*/
function swapValues(x, y) {
  let temp = x;
  x = y;
  y = temp;
  console.log(`x => ${x}, y => ${y}`);
}

swapValues(3, 4); // x => 4, y => 3
swapValues(4, 5); // x => 5, y => 4

/*
 *****Alternate SOlution *******
 function swapValues(x, y) {
  [x, y] = [y, x];
  console.log(`x => ${x}, y => ${y}`);
}

swapValues(3, 4); // x => 4, y => 3
swapValues(4, 5); // x => 5, y => 4
*/

/*
    6. Declare a function name reverseArray. It takes array as a parameter and it returns the reverse of the array (don't use method).

console.log(reverseArray([1, 2, 3, 4, 5]))
//[5, 4, 3, 2, 1]
console.log(reverseArray(['A', 'B', 'C']))
//['C', 'B', 'A']

*/

function reverseArray(arr) {
  const reversed = []; // new array to hold reversed elements

  for (let i = arr.length - 1; i >= 0; i--) {
    reversed.push(arr[i]);
  }

  return reversed;
}

// Test cases
console.log(reverseArray([1, 2, 3, 4, 5])); // [5, 4, 3, 2, 1]
console.log(reverseArray(['A', 'B', 'C'])); // ['C', 'B', 'A']

/*
************ Alternate Solution ******
function reverseArray(arr) {
  const reversed = [];
  for (let i = 0; i < arr.length; i++) {
    reversed = [arr[i], ...reversed]; // prepend each element
  }
  return reversed;
}
*/

//7. Declare a function name capitalizeArray. It takes array as a parameter and it returns the - capitalizedarray.
function capitalizeArray(arr){
  return arr.filter(item => item.toUpperCAse());
}

console.log(capitalizeArray(['hello', 'a', 'b']));

//8 . Declare a function name addItem. It takes an item parameter and it returns an array after adding the item
let arrItems = []
function addItem(item){
  return arrItems.push(item)
}

addItem('Chicken');
addItem('Butter');
addItem('X')

console.log(arrItems) //["Chicken", "Butter", "X"]

/** Other solution
 * let arrItems = []
function addItem(item){
  arrItems.push(item);
  return arrItems.slice();
}
 */

//8. Declare a function name removeItem. It takes an index parameter and it returns an array after removing an item
function removeItem(item) {
	const index = arrItems.indexOf(item);
	if (index !== -1) {
		arrItems.splice(index, 1);
		console.log(`${item} removed from the array list.`);
	} else {
		console.log(`${item} is not in the array list.`);
	}
}
removeItem('Rice')
console.log(arrItems)  // "Rice is not in the array list." ["Chicken", "Butter", "X"]
removeItem('Butter')
console.log(arrItems) //"Butter removed from the array list." ["Chicken", "X"]

//10. Declare a function name sumOfNumbers. It takes a number parameter and it adds all the numbers in that range.
let sumOfNumbers = (num) => {
  let sum = 0;
  for (let i = 0 ; i <= num; i++){
    sum += i;
  }
  return sum;
}

console.log(sumOfNumbers(5)); //15

//11. Declare a function name sumOfOdds. It takes a number parameter and it adds all the odd numbers in that - range.
let sumOfOdds = (num) => {
  let sum = 0;
  for (let i = 0 ; i <= num; i++){
    if (i % 2 === 0) sum += i;
  }
  return sum;
}
console.log(sumOfOdds(5)); //6

//12. Declare a function name sumOfEven. It takes a number parameter and it adds all the even numbers in that - range
let sumOfEven = (num) => {
  let sum = 0;
  for (let i = 0 ; i <= num; i++){
    if (i % 2 !== 0) sum += i;
  }
  return sum;
}
console.log(sumOfEven(5)); //9

/*
13. Declare a function name evensAndOdds . It takes a positive integer as parameter and it counts number of evens and odds in the number.
*/
let evensAndOdds = (num) => {
  if(num < 0) return `Please enter positive integer number`
  let sumEven = 0;
  let sumOdd = 0;
  for (let i = 0 ; i <= num; i++){
    if (i % 2 === 0) {
      sumEven += i;
    } else {
      sumOdd +=i
    }
  }
  console.log(`The number of odds are ${sumOdd}`);
  console.log(`The number of evens are ${sumEven}`);
}
evensAndOdds(100); // "The number of odds are 50"   "The number of evens are 51"

/**
 * 14. Write a function which takes any number of arguments and return the sum of the arguments

sum(1, 2, 3) // -> 6
sum(1, 2, 3, 4) // -> 10
 */
function sum(...nums) {
  return nums.reduce((acc, n) => acc + n, 0);
}

console.log(sum(1, 2, 3));      // 6
console.log(sum(1, 2, 3, 4));   // 10

// 15. Writ a function which generates a randomUserIp.
function randomUserIp(){
  let ran1 = Math.floor(Math.random() * 256);
  let ran2 = Math.floor(Math.random() * 256);
  let ran3 = Math.floor(Math.random() * 256);
  let ran4 = Math.floor(Math.random() * 256);
  return `${ran1}.${ran2}.${ran3}.${ran4}`;
}
console.log(randomUserIp())

/***Cleaner and reusable ****
 * function randomUserIp() {
    const octet = () => Math.floor(Math.random() * 256);
    return `${octet()}.${octet()}.${octet()}.${octet()}`;
  }
*/

// 16. Write a function which generates a randomMacAddress
function randomMacAddress() {
  const hex = () => Math.floor(Math.random() * 16).toString(16).padStart(2, '0');
  return Array.from({ length: 6 }, hex).join(':');
}

console.log(randomMacAddress())

/***
 * 17. Declare a function name randomHexaNumberGenerator. When this function is called it generates a random hexadecimal number. The function return the hexadecimal number.

console.log(randomHexaNumberGenerator());
'#ee33df'
 */
function randomHexaNumberGenerator() {
  const hex = () => Math.floor(Math.random() * 256)
    .toString(16)
    .padStart(2, '0');
  return `#${hex()}${hex()}${hex()}`; // e.g., "#ee33df"
}
console.log(randomHexaNumberGenerator());


/***
 * 18. Declare a function name userIdGenerator. When this function is called it generates seven character id. The function return the id.

console.log(userIdGenerator());
41XTDbE
 */
function userIdGenerator() {
  const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789';
  let id = '';
  for (let i = 0; i < 7; i++) {
    id += chars.charAt(Math.floor(Math.random() * chars.length));
  }
  return id;
}

console.log(userIdGenerator());

/*********************Exercises: Level 3 ************************/

/*
 1. Modify the userIdGenerator function. Declare a function name userIdGeneratedByUser. It doesn’t take any parameter but it takes two inputs using prompt(). One of the input is the number of characters and the second input is the number of ids which are supposed to be generated.

userIdGeneratedByUser()
'kcsy2
SMFYb
bWmeq
ZXOYh
2Rgxf
'
userIdGeneratedByUser()
'1GCSgPLMaBAVQZ26
YD7eFwNQKNs7qXaT
ycArC5yrRupyG00S
UbGxOFI7UXSWAyKN
dIV0SSUTgAdKwStr
*/

function userIdGeneratedByUser() {
  // Prompt for inputs
  const lengthInput = prompt("Enter the number of characters for each ID:");
  const countInput = prompt("Enter the number of IDs to generate:");

  const idLength = parseInt(lengthInput, 10);
  const count = parseInt(countInput, 10);

  // Basic validation
  if (Number.isNaN(idLength) || Number.isNaN(count) || idLength <= 0 || count <= 0) {
    console.error("Invalid input. Please provide positive integers for length and count.");
    return;
  }

  const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789';
  const ids = [];

  for (let i = 0; i < count; i++) {
    let id = '';
    for (let j = 0; j < idLength; j++) {
      id += chars.charAt(Math.floor(Math.random() * chars.length));
    }
    ids.push(id);
  }

  // Output: newline-separated string (and also log each line if needed)
  const result = ids.join('\n');
  console.log(result);
  return result;
}

// Example usage (will prompt for inputs):
userIdGeneratedByUser();

/*
2.  Write a function name rgbColorGenerator and it generates rgb colors.

rgbColorGenerator()
rgb(125,244,255)
*/

const rgbColorGenerator = () => {
  const rand = () => Math.floor(Math.random() * 256);
  return `rgb(${rand()},${rand()},${rand()})`;
};

// Example usage:
console.log(rgbColorGenerator()); // e.g., "rgb(12,180,255)"


/**** Other Solutions
 * const rgbColorGenerator = () => {
    const r = Math.floor(Math.random() * 256);
    const g = Math.floor(Math.random() * 256);
    const b = Math.floor(Math.random() * 256);
    return `rgb(${r},${g},${b})`;
};
 */