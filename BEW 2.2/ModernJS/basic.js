// const student = {
//     name: 'John',
//     age: 18
// }

// student.age = 25;
// console.log(student.age); // 25 

// student = { name: 'Alex', age: 21 }; // Uncaught TypeError: Assignment to constant variable.

//------------------------------------------------------------------------------destructuring object

// Without destructuring
// const user = {
//     name: 'John Doe',
//     age: 25
// };

// Without destructuring
// const name = user.name;
// const age = user.age;

// With destructuring
// const {name, age} = user

// console.log(user.name); // John Doe
// console.log(age.name); // 25

// const badmintonRaquet = {
//     name: "88D Pro",
//     grip: "Super Grip",
//     string: "Exbolt 63",
//     tension: "28"
// }

// const {name, grip, string, tension} = badmintonRaquet

// console.log(name)
// console.log(grip)
// console.log(string)
// console.log(tension)

//-------------------------------------------------------- spread operator array

// Without spread operator
// const oldArray = [1, 2, 3];
// const newArray = oldArray.concat([4, 5, 6]);

// console.log(newArray); // [1, 2, 3, 4, 5, 6]

// With spread operator
const oldArray = [1, 2, 3];
const newArray = [...oldArray, 4, 5, 6];

console.log(newArray); // [1, 2, 3, 4, 5, 6]

const cars = ["Toyota", "Honda", "Mazda"]
const theseNewCars = [...cars,"BMW", "Perodua", "Nissan"]

console.log(theseNewCars)

//-----------------------------------------------------destructuring nested object

// const student = {
//     name: 'John Doe',
//     age: 16,
//     grade: '10th',
//     parents: {
//         father: 'Mark Doe',
//         mother: 'Jane Doe'
//     }
// };

// const { name, age, grade, parents: { father, mother } } = student;

// const parents = student.parents

// console.log(father, mother); // Mark Doe
// console.log(parents); // Mark Doe

// const { father, mother } = student.parents

// console.log(father, mother)

// -----------------------------------------------------------------------destructuring functions parameters

function greetPerson({name, age}) {
    console.log(`Hello, ${name}. You are ${age} years old.`);
}

// const person = {
//     name: 'John Doe',
//     age: 20
// };


// greetPerson(person); 


// ----------------------------------------------------------------Default Values with Destructuring
// const {name, age, profession = "student"} = person

// console.log(profession)

// ------------------------------------------------------------------Spread Operator with Arrays
const nums1 = [1, 2, 3];
const nums2 = [4, 5, 6];

const nums3 = [...nums1, ...nums2];

console.log(nums3); // [1, 2, 3, 4, 5, 6]

// ------------------------------------------------------------Spread Operator with Objects

const person = {
    name: 'John Doe',
    age: 20
};

const student = {
    ...person,
    grade: '10th'
};

console.log(student); // { name: 'John Doe', age: 20, grade: '10th' }


// -----------------------------------------------------Spread Operator in Function Arguments

function sum(a, b, c) {
    return a + b + c;
}

const nums = [1, 2, 3];

console.log(sum(...nums)); // 6

// ------------------------------------------------Destructuring and Spread with Arrays
const numbers = [1, 2, 3, 4, 5];
const [first, ...rest] = numbers;

console.log(first); // 1
console.log(rest); // [2, 3, 4, 5]

// -------------------------------------------- Spread + Change with Objects

// const user = {
//     name: 'John Doe',
//     age: 20,
//     profession: 'student'
// };

// const updatedUser = {
//     ...user,
//     name: 'Jane Doe'
// };

// console.log(updatedUser); // { name: 'Jane Doe', age: 20, profession: 'student' }

// ------------------------------------------------Combining Destructuring and Spread in Function Arguments

const user = {
    id: '1',
    name: 'John Doe',
    age: 20,
    profession: 'student'
};

const printUserInfo = ({ name, ...rest }) => {
    console.log(name);
    console.log(rest);
};

printUserInfo(user);
// John Doe
// { id: '1', age: 20, profession: 'student' }