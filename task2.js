// Count how many times a string has the letter a or A


// function countA(str) {
//   // The regular expression /a/gi searches for 'a' (case-insensitive 'i')
//   // globally 'g' throughout the string.
//   const matches = str.match(/a/gi); 
//   // If no matches are found, match() returns null, so we handle that case.
//   return matches ? matches.length : 0;
// }

// // Example usage:
// const myString1 = "Apple and Banana";
// const count1 = countA(myString1);
// console.log(`The letter 'a' or 'A' appears ${count1} times in "${myString1}"`); // Output: 4

let text ="i am a learning web dev and aslo Artist"
let count=0;
for(let i=0; i<text.length; i++){
  if(text[i]==='a' || text[i]==='A'){
    count++;
  }
}
console.log("Number of 'a' or 'A':", count)

