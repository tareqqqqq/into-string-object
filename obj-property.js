const car = {
    make: "Toyota",
    model: "Corolla",
    year: 2020,
    'market value': 30000
};
// console.log(car)
// ----------dot notation -----------------
// direct value from object
 console.log(car.year)
//  set a variable
 const modell=car.model;
 console.log(modell)

//  ---------third backet diya access-------------------
console.log(car['year'])
// set variable

const yr=car['year']
console.log(yr)

// if any object property has a gap then access below

const value=car['market value']
console.log(value)

//  -------change object and new property--------------
car.model="peyera"
car['year']=2031;

// add new propety and value
car.country='USA'
console.log(car)
const keyName='year'
console.log(car[keyName])
// add property value
const propName='make'
car[propName]='honda'
console.log(car)
