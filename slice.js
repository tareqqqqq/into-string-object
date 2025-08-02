// String Slice, Join, Concat and includes:

// Slice:

const address= 'andorkillah';
const part=address.slice(2,6);
console.log(part);

// split and join 

const sentence=' I am good hardworking person';
// console.log(sentence.split(''))
console.log(sentence.split(' '))
console.log(sentence.split('a'))

const friendStr='abdul, malek, robin, tareq';
const friends=friendStr.split(',')
console.log(friends)
const realFriend= ['abdul', 'malek', ' robin', ' tareq' ]
console.log(realFriend.join())

//comment:  using split string to array  and uning join array to string