// Capitalize Every first Letter of each word in a String

const mySentence = "freeCodeCamp is an awesome resource";
const words = mySentence.split(" ");

for (let i = 0; i < words.length; i++) {
    words[i] = words[i][0].toUpperCase() + words[i].substr(1);
}

   const join= words.join(" ");
   console.log(join)


const mySentences = "freeCodeCamp is an awesome resource";

const finalSentence = mySentences.replace(/(^\w{1})|(\s+\w{1})/g, letter => letter.toUpperCase());
console.log(finalSentence)