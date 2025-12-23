//Exercise: Level 1

//1. Declare a variable named challenge and assign it to an initial value '30 Days Of JavaScript'.
const challenge = '30 Days Of JavaScript';

//2. Print the string on the browser console using console.log()
console.log(challenge); //30 Days Of JavaScript

//3. Print the length of the string on the browser console using console.log()
console.log(challenge.length); // 21

//4. Change all the string characters to capital letters using toUpperCase() method
const chrToUpper = challenge.toUpperCase();
console.log(chrToUpper); //30 DAYS OF JAVASCRIPT

//5. Change all the string characters to lowercase letters using toLowerCase() method
const chrToLower = chrToUpper.toLowerCase();
console.log(chrToLower) // 30 days of javascript


//6. Cut (slice) out the first word of the string using substr() or substring() method
const cutFirstWord = challenge.substring(0, 2);
console.log(cutFirstWord) // '30'

//7. Slice out the phrase Days Of JavaScript from 30 Days Of JavaScript.
const phrase = challenge.slice(challenge.indexOf('Days Of JavaScript'))
console.log(phrase) //Days Of JavaScript'

//8. Check if the string contains a word Script using includes() method
console.log(challenge.includes('Script')); // true

//9. Split the string into an array using split() method
console.log(challenge.split('')); // ['3', '0', ' ', 'D', 'a', 'y', 's', ' ', 'O', 'f', ' ', 'J', 'a', 'v', 'a', 'S', 'c', 'r', 'i', 'p', 't']

//10. Split the string 30 Days Of JavaScript at the space using split() method
console.log(challenge.split(' ')); // ['30', 'Days', 'Of', 'JavaScript']

//11. 'Facebook, Google, Microsoft, Apple, IBM, Oracle, Amazon' split the string at the comma and change it to an array.
console.log('Facebook, Google, Microsoft, Apple, IBM, Oracle, Amazon'.split(',')) // ['Facebook', ' Google', ' Microsoft', ' Apple', ' IBM', ' Oracle', ' Amazon']

//12. Change 30 Days Of JavaScript to 30 Days Of Python using replace() method.
console.log("'" + challenge + "'" + ' Replaced JavaScript with Python becomes ' + "'" + challenge.replace('JavaScript', 'Python') + "'");  //'30 Days Of Python'

//13. What is character at index 15 in '30 Days Of JavaScript' string? Use charAt() method.
console.log(challenge.charAt('15')) // 'S'

//14. What is the character code of J in '30 Days Of JavaScript' string using charCodeAt()
console.log(challenge.charCodeAt('J')); // 51

//15. Use indexOf to determine the position of the first occurrence of a in 30 Days Of JavaScript
console.log(challenge.indexOf('a')); // 4

//16. Use lastIndexOf to determine the position of the last occurrence of a in 30 Days Of JavaScript.
console.log(challenge.lastIndexOf('a')); // 14

//17. Use indexOf to find the position of the first occurrence of the word because in the following sentence:'You cannot end a sentence with because because because is a conjunction'
const text = 'You cannot end a sentence with because because because is a conjunction';
console.log(text.indexOf('because')); // 31

//18. Use lastIndexOf to find the position of the last occurrence of the word because in the following sentence:'You cannot end a sentence with because because because is a conjunction'
console.log(text.lastIndexOf('because')); // 47

//19. Use search to find the position of the first occurrence of the word because in the following sentence:'You cannot end a sentence with because because because is a conjunction'
console.log(text.search('because')); //31

//20. Use trim() to remove any trailing whitespace at the beginning and the end of a string.E.g ' 30 Days Of JavaScript '
console.log(' 30 Days Of JavaScript '.trim()); //0 Days Of JavaScript

//21. Use startsWith() method with the string 30 Days Of JavaScript and make the result true
console.log(challenge.startsWith('3')); //true

//22. Use endsWith() method with the string 30 Days Of JavaScript and make the result true
console.log(challenge.endsWith('Script')); // true

//23. Use match() method to find all the a’s in 30 Days Of JavaScript
let matchingValue = /a/gi
console.log(challenge.match(matchingValue)) // ['a', 'a', 'a']

//24. Use concat() and merge '30 Days of' and 'JavaScript' to a single string, '30 Days Of JavaScript'
console.log(challenge.concat('30 Days Of', 'JavaScript')); // 30 Days Of JavaScript30 Days OfJavaScript

//25. Use repeat() method to print 30 Days Of JavaScript 2 times
console.log(challenge.repeat(2)); //30 Days Of JavaScript30 Days Of JavaScript



/*** Exercise: Level 2 ***/

// 1. Using console.log() print out the following statement:
// The quote 'There is no exercise better for the heart than reaching down and lifting people up.' by John Holmes teaches us to help one another.

console.log("The quote 'There is no exercise better for the heart than reaching down and lifting people up.' by John Holmes teaches us to help one another.");

//2. Using console.log() print out the following quote by Mother Teresa:
//"Love is not patronizing and charity isn't about pity, it is about love. Charity and love are the same -- with charity you give love, so don't just give money but reach out your hand instead."
console.log('"Love is not patronizing and charity isn\'t about pity, it is about love. Charity and love are the same -- with charity you give love, so don\'t just give money but reach out your hand instead."');

//3. Check if typeof '10' is exactly equal to 10. If not make it exactly equal.
console.log(typeof '10', 10) 
console.log(typeof '10' === typeof 10 || 10) 

//4. Check if parseFloat('9.8') is equal to 10 if not make it exactly equal with 10.
console.log(parseFloat('9.8') === 10 || 10);

//5. Check if 'on' is found in both python and jargon
console.log('python'.includes('on') && 'jargon'.includes('on')) // true

//6. I hope this course is not full of jargon. Check if jargon is in the sentence.
console.log('I hope this course is not full of jargon.'.includes('jargon')) // true

//7. Generate a random number between 0 and 100 inclusively.
let randomNum = Math.floor(Math.random() * 101)
console.log(randomNum);

//8. Generate a random number between 50 and 100 inclusively.
const min = 50;
const max = 100;
const rand = Math.floor(Math.random() * (max - min + 1) + min);
console.log(rand);

//9. Generate a random number between 0 and 255 inclusively.
const largeRand = Math.floor(Math.random() * 256);
console.log(largeRand);

//10. Access the 'JavaScript' string characters using a random number.
let randNum = Math.floor(Math.random() * ('JavaScript'.length + 1));
console.log('JavaScript'[randNum]);

/*
11. Use console.log() and escape characters to print the following pattern.

1 1 1 1 1
2 1 2 4 8
3 1 3 9 27
4 1 4 16 64
5 1 5 25 125
*/
console.log("1\t1\t1\t1\t1");
console.log("2\t1\t2\t4\t8");
console.log("3\t1\t3\t9\t27");
console.log("4\t1\t4\t16\t64");
console.log("5\t1\t5\t25\t125");

//12. Use substr to slice out the phrase because because because from the following sentence:'You cannot end a sentence with because because because is a conjunction'
const startIndex = text.indexOf('because');
const endIndex = text.lastIndexOf('because');
const valueLength = 'because'.length;
console.log(text.substr(startIndex, endIndex - startIndex + valueLength));

/*** Excercises: Level 3 ***/

//1. 'Love is the best thing in this world. Some found their love and some are still looking for their love.' Count the number of word love in this sentence
const sentence = 'Love is the best thing in this world. Some found their love and some are still looking for their love';
const valuematch = /love/gi;
sentence = sentence.toLocaleLowerCase();

const result = sentence.match(valuematch);
console.log(result) // ['love', 'love', 'love'];
const resultCount = result.length;
console.log(`The word 'love' appears ${resultCount}times in the sentence '${sentence}\'`)

//2. Use match() to count the number of all because in the following sentence:'You cannot end a sentence with because because because is a conjunction'
const newValueMatch = /because/gi;

const newResult = text.match(newValueMatch);
console.log(newResult); // ["because", "because", "because"]
const newResultCount = newResult.length;
console.log(`the word 'because' appears ${newResultCount} time in the sentence '${text}`);


//3. Clean the following text and find the most frequent word (hint, use replace and regular expressions).

const sentenc = '%I $am@% a %tea@cher%, &and& I lo%#ve %te@a@ching%;. The@re $is no@th@ing; &as& mo@re rewarding as educa@ting &and& @emp%o@weri@ng peo@ple. ;I found tea@ching m%o@re interesting tha@n any ot#her %jo@bs. %Do@es thi%s mo@tiv#ate yo@u to be a tea@cher!? %Th#is 30#Days&OfJavaScript &is al@so $the $resu@lt of &love& of tea&ching'

const cleaned = sentenc
  .replace(/[^a-zA-Z0-9 ]/g, ' ')   // remove symbols
  .replace(/\s+/g, ' ');           // remove extra spaces

console.log(cleaned);


//4. Calculate the total annual income of the person by extracting the numbers from the following text. 'He earns 5000 euro from salary per month, 10000 euro annual bonus, 15000 euro online courses per month.'
const text1 = "He earns 5000 euro from salary per month, 10000 euro annual bonus, 15000 euro online courses per month";
let numberStorage = text1.match(/\d+/g);
console.log(numberStorage); // ["5000", "10000", "15000"]
let monthly = Number(numberStorage[0]);
let annualBonus = Number(numberStorage[1]);
let onlineCourses = Number(numberStorage[2]);

total = (monthly * 12) + annualBonus + (onlineCourses * 12);
console.log(`Total annual income is ${total} euro`); //"Total annual income is 250000 euro"