let fruits = ["apple", "banan", "orange", "mango", "lichi"];

// let newFruits = fruits.map((f, idx) => {
//     // console.log(`${idx + 1} -> ${f}`);
//     return `${idx + 1} -> ${f}`;
// });

// let newFruits2 = fruits.map((f) => f.toLowerCase());

// let filterFruits = fruits.filter((f) => f.length > 5);
// let findFruits = fruits.find((f) => f.length > 5);

// console.log(filterFruits, "\n", findFruits);
// console.log(typeof (filterFruits));  // it's return object
// console.log(typeof (findFruits)); // it's return string

let findFr = fruits.includes("lichis");

//some / every
let students = [
    { name: "Rahim", marks: 85 },
    { name: "Karim", marks: 45 },
    { name: "Fahim", marks: 70 }
];
// let studentCheck = students.some((s) => s.marks > 80);
// console.log(studentCheck);  // only ekjon korleai hobe 
let studentCheck1 = students.every((s) => s.marks > 47);
console.log(studentCheck1);  // sobay ke hote hobe ba korte hobe

let products = [
    { title: "Mouse", price: 500, inStock: true },
    { title: "Keyboard", price: 1200, inStock: false },
    { title: "Monitor", price: 8000, inStock: true },
    { title: "Headphone", price: 1500, inStock: true }
];

let totalPrice = products.reduce((acc, current) => {
    return (acc += current.price);
}, 0);
console.log(totalPrice);

// reduce short filter