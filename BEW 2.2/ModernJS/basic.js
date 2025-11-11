// const student = {
//     name: 'John',
//     age: 18
// }

// student.age = 25;
// console.log(student.age); // 25 

// student = { name: 'Alex', age: 21 }; // Uncaught TypeError: Assignment to constant variable.

//----------------------------------------------------------------------------------------------

// Without destructuring
const user = {
    name: 'John Doe',
    age: 25
};

// Without destructuring
// const name = user.name;
// const age = user.age;

// With destructuring
// const {name, age} = user

// console.log(user.name); // John Doe
// console.log(age.name); // 25

const badmintonRaquet = {
    name: "88D Pro",
    grip: "Super Grip",
    string: "Exbolt 63",
    tension: "28"
}

const {name, grip, string, tension} = badmintonRaquet

console.log(name)
console.log(grip)
console.log(string)
console.log(tension)

//--------------------------------------------------------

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

