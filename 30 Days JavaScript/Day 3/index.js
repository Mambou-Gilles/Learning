/* Exercises: Level 1 */

// 1. Declare firstName, lastName, country, city, age, isMarried, year variable and assign value to it and use the typeof operator to check different data types.
const firstName = 'Elie';
const lastName = 'Mambou';
const country = 'South Africa';
const city = 'Krugersdorp';
const age = 34;
const isMarried =  true;
const year = 2021;
console.log(typeof firstName); // string
console.log(typeof lastName); // string
console.log(typeof country); // string
console.log(typeof city); // string
console.log(typeof age); // number
console.log(typeof isMarried); // boolean
console.log(typeof year); //number

// 2. Check if type of '10' is equal to 10
console.log('10' === 10); // false because of strict equality that check both the type and the value
console.log('10' == 10) //true

// 3. Check if parseInt('9.8') is equal to 10
console.log(parseInt('9.8') === 10); // false

//4. Boolean value is either true or false.
console.log(true);
console.log(false);

//5. Write three JavaScript statement which provide truthy value.
console.log( 5 === 5); // true
console.log(typeof 4 === 'number'); // true
console.log('long' < 'longer') // true

// 6. Write three JavaScript statement which provide falsy value.
console.log( '5' === 5); // false
console.log(typeof '4' === 'number'); // false
console.log('long' > 'longer') // false

/*  7. Figure out the result of the following comparison expression first without using console.log(). After you decide the result confirm it using console.log()

8.     4 > 3        // true
9.     4 >= 3       // true
10.    4 < 3        // false
11.    4 <= 3       //false
12.    4 == 4       // true
13.    4 === 4      // true
14.    4 != 4       // false
15.    4 !== 4      //false
16.    4 != '4'     //false
17.    4 == '4'     //true
18.    4 === '4'    //false

*/
console.log(4 > 3)
console.log(4 >= 3)
console.log(4 < 3)
console.log(4 <= 3)
console.log(4 == 4)
console.log(4 === 4)
console.log(4 != 4)
console.log(4 !== 4)
console.log(4 != '4')
console.log(4 == '4')
console.log(4 === '4')

// 19. Find the length of python and jargon and make a falsy comparison statement.
console.log('python'.length !== 'jargon'.length) //false

/*
    20. Figure out the result of the following expressions first without using console.log(). After you decide the result confirm it by using console.log()

21.     4 > 3 && 10 < 12        //true
22.     4 > 3 && 10 > 12        //false
23.     4 > 3 || 10 < 12        //true
24.     4 > 3 || 10 > 12        //true
25.     !(4 > 3)                //false
26.     !(4 < 3)                //true
27.     !(false)                //true
28.     !(4 > 3 && 10 < 12)     //false
29.     !(4 > 3 && 10 > 12)     //true
30.     !(4 === '4')            //true
*/

console.log(4 > 3 && 10 < 12)
console.log(4 > 3 && 10 > 12)
console.log(4 > 3 || 10 < 12)
console.log(4 > 3 || 10 > 12)
console.log(!(4 > 3))
console.log(!(4 < 3))
console.log(!(false))
console.log(!(4 > 3 && 10 < 12))
console.log(!(4 > 3 && 10 > 12))
console.log(!(4 === '4'))

//31. There is no 'on' in both dragon and python
console.log(!('dragon'.includes('on') && 'python'.includes('on'))) //false
/* 32. Use the Date object to do the following activities

What is the year today?
What is the month today as a number?
What is the date today?
What is the day today as a number?
What is the hours now?
What is the minutes now?
Find out the numbers of seconds elapsed from January 1, 1970 to now.

*/
const now = new Date();

console.log(now.getFullYear());
console.log(now.getMonth() + 1);
console.log(now.getDate());
console.log(now.getDay());
console.log(now.getHours());
console.log(now.getMinutes());
console.log(now.getTime()); //elapsed Milliseconds
console.log(Math.floor(now.getTime() / 1000));//elapsed seconds

/* Exercises: Level 2*/
// 1.  Write a script that prompt the user to enter base and height of the triangle and calculate an area of a triangle (area = 0.5 x b x h).
let base = Number(prompt("Enter base: "));
let height = Number(prompt("Enter height: "));
let areaOfTriangle = 0.5 * base * height;
console.log(`The area of the triange is ${areaOfTriangle}`);

// 1. Write a script that prompt the user to enter side a, side b, and side c of the triangle and and calculate the perimeter of triangle (perimeter = a + b + c)
const num1 = Number(prompt('Enter side a: '));
const num2 = Number(prompt('Enter side b: '));
const num3 = Number(prompt('Enter side c: '));
const perimeterOfTriangle = num1 + num2 +num3;
console.log(`The perimeter of the trinagle is ${perimeterOfTriangle}`);

// 1. Get length and width using prompt and calculate an area of rectangle (area = length x width and the perimeter of rectangle (perimeter = 2 x (length + width))
const length = Number(prompt('Enter length: '));
const width = Number(prompt('Enter width: '));
const areaOfRectangle = length * width;
const perimeterOfRectangle = 2 * (length + width);
console.log(`The area of the rectangle is ${areaOfRectangle}`);
console.log(`The perimeter of the rectangle is ${perimeterOfRectangle}`);

//2. Get radius using prompt and calculate the area of a circle (area = pi x r x r) and circumference of a circle(c = 2 x pi x r) where pi = 3.14.
const radius = Number(prompt('Enter radius: '));
const PI = 3.14;
const areaOfCircle = PI * radius * radius;
const circumferenceOfCircle = 2 * PI * radius;
console.log(`The area of a circle is ${areaOfCircle}`);
console.log(`The circumference of a circle is ${circumferenceOfCircle}`);

//3. Calculate the slope, x-intercept and y-intercept of y = 2x -2
// Given line: y = m*x + b
let m = 2;   // slope
let b = -2;  // y-intercept

// y-intercept
let yIntercept = b;

// x-intercept: set y = 0 and solve 0 = m*x + b => x = -b/m
let xIntercept = -b / m;

// slope
let slope = m;

console.log("slope:", slope);           // 2
console.log("y-intercept:", yIntercept);  // -2
console.log("x-intercept:", xIntercept);  // 1

//Slope is m = (y2-y1)/(x2-x1). Find the slope between point (2, 2) and point(6,10)
let X1 = 2;
let Y1 = 2;
let X2 = 6;
let yY = 10;
const newSlope = (Y2-Y1)/(X2-X1);
console.log("The slope between points (2,2)  and (6,10) is:", newSlope);

//5. Compare the slope of above two questions.
/* Both slopes are 2. Therefore, the line through (2, 2) and (6, 10) is parallel to the line y = 2x − 2 (they have the same slope). */
// 1) Explicit x values
var x1 = -5;
var x2 = -4;
var x3 = -3;
var x4 = -2;
var x5 = 0;
var x6 = 1;

// 2) Compute y for each x value
var y1 = x1*x1 + 6*x1 + 9;
var y2 = x2*x2 + 6*x2 + 9;
var y3 = x3*x3 + 6*x3 + 9;
var y4 = x4*x4 + 6*x4 + 9;
var y5 = x5*x5 + 6*x5 + 9;
var y6 = x6*x6 + 6*x6 + 9;

// 3) Print results
console.log("x = " + x1 + ", y = " + y1);
console.log("x = " + x2 + ", y = " + y2);
console.log("x = " + x3 + ", y = " + y3);
console.log("x = " + x4 + ", y = " + y4);
console.log("x = " + x5 + ", y = " + y5);
console.log("x = " + x6 + ", y = " + y6);

// 4) Root where y = 0
// We know the root is x = -3 (since y = (x + 3)^2)
var xZero = -3;
var yZero = xZero*xZero + 6*xZero + 9; // should be 0

console.log("Zero occurs at x = " + xZero + ", y = " + yZero);

/*
    7. Write a script that prompt a user to enter hours and rate per hour. Calculate pay of the person?

        Enter hours: 40
        Enter rate per hour: 28
        Your weekly earning is 1120
*/

const hours = Number(prompt('Enter hours: '));
const ratePerHour = Number(prompt('Enter rate  per hour: '));
const weeklyEarning =  hours * ratePerHour;
console.log('Your weekly earning is: ', weeklyEarning);

//8. If the length of your name is greater than 7 say, your name is long else say your name is short.
const nameLength = prompt('Type your name: ').length > 7 ? 'Your name is long.' : 'Your name is short.';
console.log(nameLength);

/*
    9. Compare your first name length and your family name length and you should get this output.

        let firstName = 'Asabeneh'
        let lastName = 'Yetayeh'

        Your first name, Asabeneh is longer than your family name, Yetayeh
*/
let newFirstName = prompt('Enter your first name: ');
let newLastName =  prompt('Enter your last name: ');
let firstLonger = `Your first name, ${newFirstName} is longer than your family name, ${newLastName}`;
let lastLonger = `Your last name, ${newLastName} is longer than your first name, ${newFirstName}`;
let sameLength = `Your first name, ${newFirstName} as the same length as your family name, ${newLastName}`
let nameCheck =     newFirstName.length  > newLastName.length ? firstLonger : 
                    newFirstName.length < newLastName.length ? lastLonger : 
                    sameLength;
console.log(nameCheck);

/*
    10. Declare two variables myAge and yourAge and assign them initial values and myAge and yourAge.

    let myAge = 250
    let yourAge = 25
    I am 225 years older than you.
*/

let myAge = 250 // use let myAge = Number(prompt('Enter your Age: ));
let yourAge = 25 // use let yourAge = Number(prompt('Enter age you want to compare againts your age: ))
let ageComparison = myAge > yourAge ? `I am ${myAge - yourAge} years older than you.` : myAge < yourAge ? `You are ${yourAge -myAge} years older than me` : `We have the same age.`
console.log(ageComparison);

/*

11. Using prompt get the year the user was born and if the user is 18 or above allow the user to drive if not tell the user to wait a certain amount of years.

    Enter birth year: 2000
    You are 25. You are old enough to drive

    Enter birth year: 2010
    You are 15. You will be allowed to drive after 3 years.
*/
let birthYear = Number(prompt('Enter birth year: '));
let current = new Date();
let currentYear = current.getFullYear();
let calculateYear = currentYear - birthYear;
let resultYear = calculateYear >= 18 ? `You are ${calculateYear}. You are old enough to drive` : `You are ${calculateYear}. You will be allowed to drive after ${18 - calculateYear} years`
console.log(resultYear);

/*
    12. Write a script that prompt the user to enter number of years. Calculate the number of seconds a person can live. Assume some one lives just hundred years

        Enter number of years you live: 100
        You lived 3153600000 seconds.
*/

let NumberYears = Number(prompt('Enter number of years you live: '));
let yearsLived = NumberYears * 365 * 24 * 3600; // 365 number of days in a year; 24 is for 24 hours for the day; 3600 is the number of seconds in an hour
console.log(`You lived ${yearsLived} seconds.`);

/*
    13. Create a human readable time format using the Date time object
        YYYY-MM-DD HH:mm
        DD-MM-YYYY HH:mm
        DD/MM/YYYY HH:mm
*/
const humanTime = new Date();
console.log(`YYYY-MM-DD HH:mm  ${humanTime.getFullYear()}-${humanTime.getMonth() + 1}-${humanTime.getDate()} ${humanTime.getHours()}:${humanTime.getMinutes()}`);
console.log(`DD-MM-YYYY HH:mm  ${humanTime.getDate()}-${humanTime.getMonth() + 1}-${humanTime.getFullYear()} ${humanTime.getHours()}:${humanTime.getMinutes()}`);
console.log(`DD/MM/YYYY HH:mm  ${humanTime.getDate()}/${humanTime.getMonth() + 1}/${humanTime.getFullYear()} ${humanTime.getHours()}:${humanTime.getMinutes()}`);

/*
    Exercises: Level 3
    Create a human readable time format using the Date time object. The hour and the minute should be all the time two digits(7 hours should be 07 and 5 minutes should be 05 )
    YYY-MM-DD HH:mm eg. 20120-01-02 07:05
*/

// Current date/time, formatted as YYYY-MM-DD HH:mm
// Current date/time, formatted as YYYY-MM-DD HH:mm (no functions, no ternaries)
const dt = new Date();

const Year = dt.getFullYear();
const month = (dt.getMonth() + 1);
const day = dt.getDate();
const Hours = dt.getHours();
const minutes = dt.getMinutes();

// Pad without a function or ternary by using string operations
const monthStr = ('0' + month).slice(-2);
const dayStr   = ('0' + day).slice(-2);
const hoursStr = ('0' + Hours).slice(-2);
const minsStr  = ('0' + minutes).slice(-2);

const formatted = Year + '-' + monthStr + '-' + dayStr + ' ' + hoursStr + ':' + minsStr;

console.log(formatted); // e.g., "2025-11-28 14:07"