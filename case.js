
// lower case and upper case 


const school= 'Banghakhan High School';
const subject= 'Chemistry';
const book='chemIsTry';

console.log(school.toLowerCase())
console.log(school.toUpperCase())

if(subject.toLowerCase() === book.toLowerCase()){
    console.log('read')
}
else{
     console.log(' not read')
}


// if(subject===book){
//     console.log('read')
// }
// else{
//      console.log(' not read')
// }
// output: not read


// trim : string moddhe khali thakle

const subjects= 'chemistry';
const books='   chemistry';



if(subjects.trim() === books.trim()){
    console.log('read')
}
else{
     console.log(' not read')
}
// if(subjects === books){
//     console.log('read')
// }
// else{
//      console.log(' not read')
// }
