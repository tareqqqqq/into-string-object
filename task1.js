// Task-1:
// Count how many times a string has the letter a

// const part=' I am a learning web dev'
// console.log(part.includes('a'))
// let letter='a'
// let occur=part.split(letter)
// console.log(occur)

let sentence='I am a web developer';
let letters='a';
let count= 0;
for(let i=0; i<sentence.length; i++){
    if(sentence[i] === letters){
        count++;
    }
}
console.log(count)


//  let myString = "hello world";
//         let letterToFind = 'l';
//         let occurrences = myString.split(letterToFind).length - 1;
//         // console.log(`The letter '${letterToFind}' appears ${occurrences} times.`);
//         console.log(occurrences)

    //         let myStrings = "programming";
    // let regex = /g/g; // 'g' flag for global match
    // let matches = myStrings.match(regex);
    // let occurrence = matches ? matches.length : 0;
    // console.log(`The letter 'g' appears ${occurrence} times.`);