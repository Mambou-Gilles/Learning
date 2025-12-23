/*

Challenge

Medium
Create a function named reverseVowels that takes a string as its parameter and returns the string with all its vowels (a, e, i, o, u) reversed in position. Non-vowel characters should stay in their original positions.

For example:

"hello" should return "holle" (because 'e' and 'o' swap positions)
"programming" should return "pregramming" (because 'o', 'a', and 'i' are reversed)
The function should be case-sensitive (treat uppercase and lowercase vowels differently).
*/

function reverseVowels(str) {
    const vowels = ['a', 'e', 'i', 'o', 'u', 'A', 'E', 'I', 'O', 'U'];
    // Convert string to array to make it mutable
    const chars = str.split('');
    
    // First, collect all vowels
    let foundVowels = [];
    for (let char of str) {
        if (vowels.includes(char)) {
            foundVowels.push(char);
        }
    }
    
    // Reverse the vowels array
    foundVowels.reverse();
    
    // Replace vowels in the original string
    let vowelIndex = 0;
    for (let i = 0; i < chars.length; i++) {
        if (vowels.includes(chars[i])) {
            chars[i] = foundVowels[vowelIndex];
            vowelIndex++;
        }
    }
    
    // Join the array back into a string and return
    return chars.join('');
}


/*****OTHER SOLUTION
 * function reverseVowels(s) {
    const vowels = "aeiouAEIOU";
    // Convert string to an array because strings are immutable in JS
    let chars = s.split('');
    
    let left = 0;
    let right = chars.length - 1;

    while (left < right) {
        // Move left pointer until it hits a vowel
        if (!vowels.includes(chars[left])) {
            left++;
            continue;
        }
        
        // Move right pointer until it hits a vowel
        if (!vowels.includes(chars[right])) {
            right--;
            continue;
        }

        // Swap the vowels
        [chars[left], chars[right]] = [chars[right], chars[left]];
        
        // Move both pointers inward
        left++;
        right--;
    }

    return chars.join('');
}

// Test cases
console.log(reverseVowels("hello"));       // "holle"
console.log(reverseVowels("programming")); // "pregramming"
 */