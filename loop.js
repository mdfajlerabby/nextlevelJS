// // for (let i = 0; i < 10; i++) {
// //     console.log(`console loop output : ${i}`)
// // };

// //Sir apni total 6 ta product purchase korechen ebong sorbomot mullo hoyeche 3150 BDT
// let cart = [
//     { name: "Shirt", price: 1200, quantity: 2 },
//     { name: "Pants", price: 1800, quantity: 1 },
//     { name: "Socks", price: 150, quantity: 3 }
// ];

// let totalProducts = 0;
// let totalPrice = 0;

// for (let item of cart) {
//     totalProducts += item.quantity;
//     totalPrice += item.price * item.quantity;
// }

// console.log(`Sir apni total ${totalProducts} ta product purchase korechen ebong sorbomot mullo hoyeche${totalPrice} BDT`);

let students = [
    { id: 101, name: "Rahim", age: 20, department: "CSE" },
    { id: 102, name: "Karim", age: 22, department: "EEE" }
];

function addStudent(name, age, dept) {
    let newID = students.length > 0 ? students[students.length - 1].id + 1 : 101;
    let newStudent = {
        id: newID,
        name: name,
        age: age,
        department: dept,
    };
    students.push(newStudent);
    console.log("Student added successfully.")
}

addStudent("Fahim", 25, "AI");
// console.log(students);

function getAll() {
    for (const student of students) {
        console.log(student);
    }
}

getAll();
