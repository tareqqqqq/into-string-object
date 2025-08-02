// If a given string has either x, replace x by y. if the given string has X, replace it by Y.

// Hint: You should be able to check whether x or X exists. After that, search online how to replace a character in a string.


let str = "eXample teXt with x and X";

// First, check if 'x' or 'X' exists in the string
let hasX = false;

for (let i = 0; i < str.length; i++) {
  if (str[i] === 'x' || str[i] === 'X') {
    hasX = true;
    break;
  }
}

if (hasX) {
  // Replace 'x' with 'y' and 'X' with 'Y'
  let result = "";
  for (let i = 0; i < str.length; i++) {
    if (str[i] === 'x') {
      result += 'y';
    } else if (str[i] === 'X') {
      result += 'Y';
    } else {
      result += str[i];
    }
  }
  console.log("Modified string:", result);
} else {
  console.log("No x or X found in the string.");
}




// if(){
//     
//    

// }
