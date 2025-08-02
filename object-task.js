// Task-1
// Access the golden rod color value in output.

const colors = {
    red: "#ff0000",
    green: "#00ff00",
    blue: "#0000ff",
    "golden rod": '#daa520'
};

// colors.red="#ffffff"
// console.log(colors)

console.log(colors.blue)
console.log(colors['blue'])
console.log(colors['golden rod'])



// Task-2
// For this object below add a property named passenger capacity with value 5

const car = {
    make: "Toyota",
    model: "Corolla",
    year: 2020
};

const keys=Object.keys(car);
console.log(keys)
const values=Object.values(car);
console.log(values)
car['passenger capacity']=5;
console.log(car)


// Task-3
// Display the physics marks as output.

const student = {
    name: "Hamim Sakep",
    id: 5421,
    physics: {
        subject: "HSC Physics",
        author: "Shahjahan Tapan",
        marks: 30
    }
};

console.log(student.physics.marks)




// Task-4
// Count the number of properties.

// Input:

let students = {
    name: 'Ariana Grande',
    age: 21,
    city: 'Gaibandha',
    isStudent: true
};

const numberOfProperties = Object.keys(students).length;

console.log(numberOfProperties);




// Task-5 (Hard)
// Loop through an object and print the key-value pairs with their types



let myObject = {

name: 'John Doe',
age: 25,
city: 'Example City',
isStudent: true
};
for(const prop in myObject){
    // console.log(prop)
    // console.log(myObject[prop])
    
}
const keyss=Object.keys(myObject)
console.log(keyss)

for(const key of keyss){
    console.log('key:', key,'|',typeof myObject[key])
}
