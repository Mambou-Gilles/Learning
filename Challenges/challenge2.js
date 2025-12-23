/*****
 * 
 * Iterate Over Strings


In JavaScript, strings are iterable objects, meaning you can loop through each character in a string. There are many ways to iterate over a string. we will cover a few of them here.

Using For Loop:

const text = "Hello";

for (let i = 0; i < text.length; i++) {
    console.log(text[i]);
}
Using For…of Loop:

const text = "World";

for (let char of text) {
    console.log(char);
}
Quiz icon
Quiz

2 Questions
Success icon
Done
Arrow icon

Challenge

Easy
Create a function named countUniqueVowels that takes a string as an argument and returns the number of unique vowels in the string (vowels are a, e, i, o, u). The function should not be case-insensitive. (include also the uppercased vowels)



 */

function countUniqueVowels(str) {
    const vowels = ['a', 'e', 'i', 'o', 'u', 'A', 'E', 'I', 'O', 'U'];
    let foundVowels = [];
    for (let char of str) {
        if (vowels.includes(char) && !foundVowels.includes(char)) {
            foundVowels.push(char);
        }
    }
    return foundVowels.length;
}