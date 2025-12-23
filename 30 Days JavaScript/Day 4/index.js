/*   ******** Exercises: Level 1   ********* */
/* 
    1. Get user input using prompt(“Enter your age:”). If user is 18 or older , give feedback:'You are old enough to drive' but if not 18 give another feedback stating to wait for the number of years he needs to turn 18.
    Enter your age: 30
    You are old enough to drive.

    Enter your age:15
    You are left with 3 years to drive.

*/
let age1 = Number(prompt('Enter your age'));
const ageResult = age1 >= 18 ? 'You are old enough to drive.' : `You are left with ${18 - age1} years to drive`
console.log(ageResult);

/* 
    2. Compare the values of myAge and yourAge using if … else. Based on the comparison and log the result to console stating who is older (me or you). Use prompt(“Enter your age:”) to get the age as input.
    Enter your age: 30
    You are 5 years older than me.
*/

let age2 = Number(prompt('Enter your age'));
let yourAge = 30;
let result;

if (age2 > yourAge){
    result = age2 - yourAge;
    if(result === 1){
        console.log(`I am ${result} year older than you`);
    } else {
        console.log(`I am ${result} years older than you`);
    }
    
} else if (age2 < yourAge){
    result = yourAge - age2;
    if(result === 1){
        console.log(`you are ${result} year older than me`);
    } else {
        console.log(`you are ${result} years older than me`);
    }
    
} else if (age2 === yourAge){
    console.log(`We both have the same age`);
} else if (age2 <= 0 || yourAge <= 0){
    console.log('Age cannoth be 0 or lower ')
} else {
    console.log('Please enter the correct age number')
}

/*
    3. If a is greater than b return 'a is greater than b' else 'a is less than b'. Try to implement it in to ways

    using if else
    ternary operator.
    let a = 4
    let b = 3
*/

let a = 4;
let b = 3;
const compare = a > b ? `${a} is greater than ${b}` : a < b ? `${a} is less than ${b}` : `${a} = ${b}`;
console.log(compare);


/*  
    4. Even numbers are divisible by 2 and the remainder is zero. How do you check, if a number is even or not using JavaScript?

    Enter a number: 2
    2 is an even number

    Enter a number: 9
    9 is is an odd number.
*/
let userInput = Number(prompt('Enter a number: '));
if (userInput % 2 === 0){
    console.log(`${userInput} is an even number.`)
} else {
    console.log(`${userInput} is an odd number.`)
}
/*    *********** Exercises: Level 2 *********** */
/*
    Write a code which can give grades to students according to theirs scores:
    80-100, A
    70-89, B
    60-69, C
    50-59, D
    0-49, F
*/

let grade = Number(prompt('Enter your grade: e.g 50: '));

if (isNaN(grade) || grade < 0 || grade > 100) {
  console.log('Enter a correct score number between 0 and 100');
} else {
  switch (true) {
    case grade >= 80:
      console.log('You scored an A');
      break;
    case grade >= 70:
      console.log('You scored a B');
      break;
    case grade >= 60:
      console.log('You scored a C');
      break;
    case grade >= 50:
      console.log('You scored a D');
      break;
    default:
      // grade is between 0 and 49
      console.log('You scored an F');
      break;
  }
}

/* using If-elseif-else statement:

let grade = Number(prompt('Enter your grade: e.g 50'));
if (isNaN(grade) || grade < 0 || grade > 100) {
  console.log('Enter a correct score number between 0 and 100');
} else {
    if (grade >= 80) {
      console.log('You scored an A');
    } else if (grade >= 70) {
      console.log('You scored a B');
    } else if (grade >= 60) {
      console.log('You scored a C');
    } else if (grade >= 50) {
      console.log('You scored a D');
    } else if (grade <= 49) {
      console.log('You scored an F');
  } 
}
*/

/*
  2. Check if the season is Autumn, Winter, Spring or Summer. If the user input is :
        September, October or November, the season is Autumn.
        December, January or February, the season is Winter.
        March, April or May, the season is Spring
        June, July or August, the season is Summer
*/

let seasonInput = prompt('Enter a month to view the season');
season = seasonInput.toLowerCase();

//using switch statement
switch (season){
    case 'september':
    case 'october':
    case 'november':
        console.log("The season is Autumn");
        break;
    case 'december':
    case 'january':
    case 'february':
        console.log("The season is Winter");
        break;
    case 'march':
    case 'april':
    case 'may':
        console.log("The season is Spring");
        break;
    case 'june':
    case 'july':
    case 'august':
        console.log("The season is Summer");
        break;
    default:
        console.log('Enter a correct month please');
}

//using a if statement
if (season === 'september' || season === 'october' || season === 'november') {
  console.log("The season is Autumn");
} else if (season === 'december' || season === 'january' || season === 'february') {
  console.log("The season is Winter");
} else if (season === 'march' || season === 'april' || season === 'may') {
  console.log("The season is Spring");
} else if (season === 'june' || season === 'july' || season === 'august') {
  console.log("The season is Summer");
} else {
  console.log('Enter a correct month please');
}

/*
    3. Check if a day is weekend day or a working day. Your script will take day as an input.
    What is the day  today? Saturday
    Saturday is a weekend.

    What is the day today? saturDaY
    Saturday is a weekend.

    What is the day today? Friday
    Friday is a working day.

    What is the day today? FrIDAy
    Friday is a working day.
    */
let day = prompt('What is the day today? ');
let Day = day.toLowerCase();
let properDay = Day[0].toUpperCase() + Day.slice(1)

//Using a switch statement
switch (Day){
    case 'monday':
    case 'tuesday':
    case 'wednesday':
    case 'thursday':
    case 'friday':
        console.log(`${properDay} is a working day.`);
        break;
    case 'saturday':
    case 'sunday':
        console.log(`${properDay} is a weekend.`);
        break;
    default:
        console.log('Enter a correct week day and no numbers please');
}

//Using a if-else-if-else statement:
if (Day === 'monday' || Day === 'tuesday' || Day === 'wednesday' || Day === 'thursday' || Day === 'friday') {
  console.log(`${properDay} is a working day.`);
} else if (Day === 'saturday' || Day === 'sunday') {
  console.log(`${properDay} is a weekend.`);
} else {
  console.log('Enter a correct week day and no numbers please');
}
/*
 MAking it stricter:
 let dayInput = prompt('What is the day today? ');

// Normalize input safely
let Day = (dayInput || '').toLowerCase().trim(); // ensures not null and lowers/trim
let properDay = Day ? (Day.charAt(0).toUpperCase() + Day.slice(1)) : '';

if (!Day) {
  console.log('Enter a correct week day and no numbers please');
} else if (
  Day === 'monday' || Day === 'tuesday' || Day === 'wednesday' ||
  Day === 'thursday' || Day === 'friday'
) {
  console.log(`${properDay} is a working day.`);
} else if (Day === 'saturday' || Day === 'sunday') {
  console.log(`${properDay} is a weekend.`);
} else {
  console.log('Enter a correct week day and no numbers please');
}

OR This below:

let dayInput = prompt('What is the day today? ');

// Normalize input
let Day = dayInput ? dayInput.toLowerCase() : '';
if (!Day) {
  console.log('Enter a correct week day and no numbers please');
} else if (!/^[a-z]+$/.test(Day)) {
  console.log('Enter a correct week day and no numbers please');
} else {
  let properDay = Day.charAt(0).toUpperCase() + Day.slice(1);

  if (
    Day === 'monday' || Day === 'tuesday' || Day === 'wednesday' ||
    Day === 'thursday' || Day === 'friday'
  ) {
    console.log(`${properDay} is a working day.`);
  } else if (Day === 'saturday' || Day === 'sunday') {
    console.log(`${properDay} is a weekend.`);
  } else {
    console.log('Enter a correct week day and no numbers please');
  }
}
*/

/*
    Exercises: Level 3
    Write a program which tells the number of days in a month.
    Enter a month: January
    January has 31 days.

    Enter a month: JANUARY
    January has 31 day

    Enter a month: February
    February has 28 days.

    Enter a month: FEbruary
    February has 28 days.
*/

let month = prompt('Enter a month: ');
month = (month || '').toLowerCase().trim();
let properMonth = month ? (month.charAt(0).toUpperCase() + month.slice(1)) : '';
switch (month){
    case 'february':
        console.log(`${properMonth} has 28 days.`);
        break;
    case 'january':
    case 'march':
    case 'may':
    case 'july':
    case 'august':
    case 'october':
    case 'december':
        console.log(`${properMonth} has 31 days.`);
        break;
    case 'april':
    case 'June':
    case 'september':
    case 'November':
        console.log(`${properMonth} has 30 days.`);
        break;
    default:
        console.log('Enter a corret month')
}

/*
 Using If Else If Else and being strict
 let month = prompt('Enter a month: ');
month = (month || '').toLowerCase().trim();
let properMonth = month ? (month.charAt(0).toUpperCase() + month.slice(1)) : '';

if (!month) {
  console.log('Enter a correct month');
} else if (
  month === 'february'
) {
  console.log(`${properMonth} has 28 days.`);
} else if (
  month === 'january' || month === 'march' || month === 'may' ||
  month === 'july' || month === 'august' || month === 'october' ||
  month === 'december'
) {
  console.log(`${properMonth} has 31 days.`);
} else if (
  month === 'april' || month === 'june' || month === 'september' || month === 'november'
) {
  console.log(`${properMonth} has 30 days.`);
} else {
  // This path should be unreachable if the validation is strict,
  // but keeps behavior predictable for any unexpected input.
  console.log('Enter a corret month');
}
*/


// 2. Write a program which tells the number of days in a month, now consider leap year.

let monthInput = prompt('Enter a month (e.g., February): ');
let yearInput = prompt('Enter a year (e.g., 2024): ');

let m = (monthInput || '').toLowerCase().trim();
let y = (yearInput || '').trim();

// strict numeric check for year
let year = Number(y);
let isValidYear = !isNaN(year) && year > 0;

let days;
let isLeap = false;

// determine leap year only if valid
if (isValidYear) {
    isLeap = (year % 4 === 0 && year % 100 !== 0) || (year % 400 === 0);
}

// month logic
if (m === 'january' || m === 'march' || m === 'may' || m === 'july' ||
           m === 'august' || m === 'october' || m === 'december' ) {
    days = 31;
} else if (m === 'february') {
    if (!isValidYear) {
        days = "Invalid year";
    } else if (isLeap) {
        days = 29;
    } else {
        days = 28;
    }
}  else if (m === 'april' || m === 'june' || m === 'september' || m === 'november') {
    days = 30;
} else {
    days = "Invalid month";
}

console.log(`${monthInput || 'Month'} has ${days} days${m === 'february' && y ? ` in year ${y}` : ''}.`);
