// function totalAmt(price = 10, quantity) {
//     const grandTotal = price * quantity;
//     return grandTotal;
// }

// const spend = totalAmt(50);
// console.log(spend);

// {
//     let age = 21;
// }

// function sayAge() {
//     age = 25;
// }

// console.log(age);

// const age = prompt;
// console.log(age);

// const weight = process.argv[2];
// const height = process.argv[3];

// function BMI(weight, height) {
//     const bmirpt = weight / (height * height);
//     return bmirpt;
// }
// if (BMI <= 17 && BMI > 25) {
//     console.log("Dumb bro ! your are under weight , you need to eat healthy food daily .")
// } else {
//     console.log("Congrts, bro! You are totally fit. ")
// };

// console.log(BMI(weight, height));


// const weight = process.argv[2];
// const height = process.argv[3];

// function calculateBMI(w, h) {
//     const bmirpt = w / (h * h);
//     return bmirpt;
// }

// const bmiResult = calculateBMI(weight, height);

// // Print the calculated BMI first so you can see what it actually is
// console.log("Your BMI is:", bmiResult);

// // Fixed the logic: Underweight (< 18.5) OR Overweight (> 25)
// if (bmiResult < 18.5 || bmiResult > 25) {
//     console.log("Dumb bro! You are not in the normal weight range, you need to take care of your health.");
// } else {
//     console.log("Congrats, bro! You are totally fit.");
// }

const weight = process.argv[2];
const height = process.argv[3];

function bmical(weight, height) {
    const bmirpt = weight / (height * height);
    return bmirpt;
}

console.log("Your BMI report is : ", bmical(weight, height));
if (bmical < 18.5 || bmical > 25) {
    console.log("Dumb bro! You are not in the normal weight range, you need to take care of your health.");
} else {
    console.log("Congrats, bro! You are totally fit.");
}