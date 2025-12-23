/*  *********     💻 Exercise
                    Exercise: Level 1

    ******************** */
   const countries = [
  'Albania',
  'Bolivia',
  'Canada',
  'Denmark',
  'Ethiopia',
  'Finland',
  'Germany',
  'Hungary',
  'Ireland',
  'Japan',
  'Kenya'
]

const webTechs = [
  'HTML',
  'CSS',
  'JavaScript',
  'React',
  'Redux',
  'Node',
  'MongoDB'
]

// 1. Declare an empty array;
const newArray = [];

//2. Declare an array with more than 5 number of elements
const arrayWith5NumbersElements = [0, 1 , 2, 3, 4, 5, 6];
console.log(arrayWith5NumbersElements)

//3. Find the length of your array
const lengthOfArray = arrayWith5NumbersElements.length;
console.log(lengthOfArray)
//4. Get the first item, the middle item and the last item of the array
console.log(arrayWith5NumbersElements[0]);
console.log(arrayWith5NumbersElements[Math.floor(lengthOfArray / 2)]);
console.log(arrayWith5NumbersElements[lengthOfArray - 1]);

//5. Declare an array called mixedDataTypes, put different data types in the array and find the length of the array. The array size should be greater than 5
const mixedDataTypes = ['score', 10, true, [1,2,3,4,5], 'constant', 'biscuits'];
const lengthOfMixedDataTypes = mixedDataTypes.length;
console.log(lengthOfMixedDataTypes);

//6. Declare an array variable name itCompanies and assign initial values Facebook, Google, Microsoft, Apple, IBM, Oracle and Amazon
const itCompanies = ['Facebook', 'Google', 'Microsoft', 'Apple', 'IBM', 'Oracle', 'Amazon'];

//7. Print the array using console.log()
console.log(itCompanies);

//8. Print the number of companies in the array
const lengthOfItCompanies = itCompanies.length;
console.log(lengthOfItCompanies);

// 9. Print the first company, middle and last company
console.log(itCompanies[0]); // First company
console.log(itCompanies[Math.floor(lengthOfItCompanies / 2)]); // Middle company
console.log(itCompanies[lengthOfItCompanies - 1]);

//10. Print out each company
itCompanies.forEach(company => console.log(company));

//11. Change each company name to uppercase one by one and print them out
itCompanies.forEach(company => console.log(company.toUpperCase()));

//12. Print the array like as a sentence: Facebook, Google, Microsoft, Apple, IBM,Oracle and Amazon are big IT companies.
console.log(`${itCompanies.join()} are big IT companies`);

//13. Check if a certain company exists in the itCompanies array. If it exist return the company else return a company is not found
const company = itCompanies.indexOf('Instagram');
const isExisting = company === -1 ? console.log('company not found') : console.log(itCompanies[company])
//Cleaner way to check company existence; instead of indexOf + ternary you can use:
/* 
const company = 'Instagram';
console.log(itCompanies.includes(company) ? company : 'company not found');
*/

//14. Filter out companies which have more than one 'o' without the filter method
let newArr = []; //define an empty array
itCompanies.forEach(company =>{  // loop through the existing array that contains each items
    let count = 0 // declare a count variable to check the count of how many times the letter appears in that item being looped
    for (let i = 0; i < company.length; i++){ // loop through each character of the item selected in the previous loop
        let ch = company[i]; // declare a variable to hold the character looped
        
        if(ch === 'o' || ch === 'O'){ // check if the character is equal to o or O
            count++ // if yes, increase the count
        }
        
    }
  if (count > 1){ // if the count is greater than 1 then that matches what we need and add that in the new empty array declared above
            newArr.push(company) // can also use this newArr[newArr.length] = company
        }
})

console.log(newArr);

// 15. Sort the array using sort() method
console.log(itCompanies.sort())

//16. Reverse the array using reverse() method
console.log(itCompanies.reverse())

//17. Slice out the first 3 companies from the array
const first3Items = itCompanies.slice(0,3);
console.log(first3Items)

//18 Slice out the last 3 companies from the array
const last3Items = itCompanies.slice(-3);
console.log(last3Items);

//19. Slice out the middle IT company or companies from the array
const mid = Math.floor(itCompanies.length / 2);
const middleITCompany = itCompanies.slice(mid, mid + 1);
console.log(middleITCompany);

//20. Remove the first IT company from the array
itCompanies.splice(0,1);
console.log(itCompanies);

//21. Remove the middle IT company or companies from the array
itCompanies.splice(Math.floor(itCompanies.length / 2), 1);
console.log(itCompanies);

//Remove the last IT company from the array
itCompanies.splice(itCompanies.length - 1);
console.log(itCompanies)

// 23. Remove all IT companies
itCompanies.splice(0)
console.log(itCompanies);


/************************
    Exercise: Level 2
*************************/
//1. Create a separate countries.js file and store the countries array in to this file, create a separate file web_techs.js and store the webTechs array in to this file. Access both file in main.js file

//2. First remove all the punctuations and change the string to array and count the number of words in the array
let text = 'I love teaching and empowering people. I teach HTML, CSS, JS, React, Python.';
let removedPunctuation = text.replace(/[^\w\s]/g, ''); //// \w = [A-Za-z0-9_], \s	= one white-space character (space, tab, newline)
console.log(removedPunctuation) // ---> "I love teaching and empowering people I teach HTML CSS JS React Python"

const words = removedPunctuation.split(/\s+/);  // \s+ → one or many spaces otherwise we can use removedPunctuation.split(' ')
console.log(words);
console.log(words.length);

/*
  3. In the following shopping cart add, remove, edit items

const shoppingCart = ['Milk', 'Coffee', 'Tea', 'Honey']
*/
const shoppingCart = ['Milk', 'Coffee', 'Tea', 'Honey'];

//4. add 'Meat' in the beginning of your shopping cart if it has not been already added
const itemToAdd = 'Meat'
const shoppingCartAdd = shoppingCart.includes(itemToAdd) ? 'Item already exist' : shoppingCart.unshift(itemToAdd)
console.log(shoppingCart);

//5. add Sugar at the end of you shopping cart if it has not been already added
const itemToAdd2 = 'Sugar';
const shoppingCartAdd2 = shoppingCart.includes(itemToAdd2) ? 'Item already exist' : shoppingCart.push(itemToAdd2);
console.log(shoppingCart)

//6. remove 'Honey' if you are allergic to honey
const indexOfHoney = shoppingCart.indexOf('Honey');
shoppingCart.splice(indexOfHoney, 1);
console.log(shoppingCart);

//7. modify Tea to 'Green Tea'
const indexOfTea = shoppingCart.indexOf('Tea');
shoppingCart[indexOfTea] = 'Green Tea';
console.log(shoppingCart)

//8. In countries array check if 'Ethiopia' exists in the array if it exists print 'ETHIOPIA'. If it does not exist add to the countries list.
let countryToAdd = 'Ethiopia'
const checkOrAddCountry = countries.indexOf(countryToAdd);
const checkCountry = checkOrAddCountry === -1 ? countries.push(countryToAdd) : console.log(countryToAdd.toUpperCase());
console.log(checkCountry) // "ETHIOPIA"
console.log(countries) //["Albania", "Bolivia", "Canada", "Denmark", "Ethiopia", "Finland", "Germany", "Hungary", "Ireland", "Japan", "Kenya"]

//9. In the webTechs array check if Sass exists in the array and if it exists print 'Sass is a CSS preprocess'. If it does not exist add Sass to the array and print the array.
let webCheck = 'Sass';
const checkOrAddWeb = webTechs.indexOf(webCheck);
const checkWeb = checkOrAddWeb === -1 ? webTechs.push(webCheck) : webCheck + ' is a CSS preprocess'; // we could use the webCheck.includes(webCheck) also instead of index
console.log(webTechs);

/*
  10. Concatenate the following two variables and store it in a fullStack variable.

  const frontEnd = ['HTML', 'CSS', 'JS', 'React', 'Redux']
  const backEnd = ['Node','Express', 'MongoDB']

  console.log(fullStack)
  ["HTML", "CSS", "JS", "React", "Redux", "Node", "Express", "MongoDB"]
*/
const frontEnd = ['HTML', 'CSS', 'JS', 'React', 'Redux'];
const backEnd = ['Node','Express', 'MongoDB'];
let fullStack =frontEnd.concat(backEnd);
console.log(fullStack)

/************** Exercise: Level 3 ***************/

//The following is an array of 10 students ages:

const ages = [19, 22, 19, 24, 20, 25, 26, 24, 25, 24]

//Sort the array and find the min and max age
ages.sort()
console.log(ages)
const min = ages[0]
const max = ages[ages.length - 1]
console.log(min) //19
console.log(max); //26

/* Second method with for loop
let min = ages[0];
let max = ages[0];
for (const age of ages){
  if(age <= min ){
    min = age
  }
  if(age >= max ){
    max = age
  }
}
console.log(`Min: ${min}`)
console.log(`Max ${max}`)
*/

// Find the median age(one middle item or two middle items divided by two)
const middleItem = Math.floor(ages[ages.length / 2]);
const nextMiddleItem = middleItem - 1;
const medium = ages.length % 2 === 0 ? (ages[nextMiddleItem] + ages[middleItem]) / 2 : ages[middleItem];
console.log(medium); //24

/*Secodnd method shorter:
const mid = Math.floor(ages.length / 2);
const median = ages.length % 2 === 0
  ? (ages[mid - 1] + ages[mid]) / 2
  : ages[mid];
console.log(median);
*/

// Find the average age(all items divided by number of items)
let count = 0;
for (const age of ages){
  count += age;
}

const averageAge = count / ages.length;

console.log(averageAge); //22.8

//Find the range of the ages(max minus min)
const rangeAge = max - min;

console.log(rangeAge) // 7

//Compare the value of (min - average) and (max - average), use abs() method 1.Slice the first ten countries from the countries array
let firstValue = Math.abs(min - averageAge)
let secondValue = Math.abs(max - averageAge);
console.log(`min‐average = ${diffMin}, max‐average = ${diffMax}`);
const firstTenCountries = countries.slice(0, 10);
console.log(firstTenCountries)

//Find the middle country(ies) in the countries array
const middleCountry = countries[Math.floor(countries.length / 2)];
console.log(middleCountry)

//Divide the countries array into two equal arrays if it is even. If countries array is not even , one more country for the first half.
let result;
let result2;
if (countries.length % 2 === 0){
  result = countries.slice(0, countries.length / 2)
  result2 =countries.slice((countries.length / 2), countries.length)
} else {
  result = countries.slice(0, (countries.length / 2) + 1)
  result2 =countries.slice(countries.length / 2 + 1, countries.length)
}
 
console.log(result, result2)
 
/* Second method with shorter way:
const half = Math.ceil(countries.length / 2);   // extra to first half when odd
const firstHalf = countries.slice(0, half);
const secondHalf = countries.slice(half);
*/