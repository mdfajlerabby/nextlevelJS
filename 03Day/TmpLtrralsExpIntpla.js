// let name = "Rabby";
// let age = 23;
// // let message = "my name is " + name + ". I'm " + age + " years old.";
// // console.log(message);
// console.log(`My name is ${name} . I'm ${age} years old.`)\

// let price = 100;
// let tax = 15;

// let bill = `
//             Product Price : ${price} BDT
//             Tax (15%)     :  ${price * (tax / 100)} BDT
//             -----------------------------
//             Total bill    : ${price + price * (tax / 100)} BDT
//             `;
// console.log(bill);


// let user = {
//     name: "Fajle Rabby",
//     isLoggedIn: false,
//     role: "Admin"
// };

// Function for greeting based on time
// function getTimeOfDay() {
//     return "Evening";
// }

// let dashboard = `
//     Welcome back, ${user.name.toUpperCase()}!
//     User Role: ${user.role}
//     Status: ${user.isLoggedIn ? "🟢 Active Now" : "🔴 Offline"}
//     Time: Good ${getTimeOfDay()}, hope you are doing well.
//     Current Year: ${new Date().getFullYear()}
// `;

// console.log(dashboard);

// let user = {
//     name: "Fajle Rabby",
//     role: "Admin",
//     isLoggedIn: true
// };

// function getTimeOfDay() {
//     return "Evening";
// };

// let dashboard = `
//                  Welcome back, ${user.name}!
//                  User Role : ${user.role}
//                  status : ${user.isLoggedIn ? "active now" : "inactive"}
//                  Time : Good ${getTimeOfDay()}, hope you are doing well.
//                  Current Year : ${new Date().getFullYear()}
//                 `;

// console.log(dashboard);

let inStock = 5;
console.log(`Status : ${inStock > 0 ? "In Stock" + " " + inStock : "Stock Out"}`);