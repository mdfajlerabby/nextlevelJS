let name = ["Fajle", "Rabby", "Litton", "Fatem", "Akter"];
console.log(typeof (name));
console.table(name);
console.log(name);
console.log(name.join("- "));
console.log(name.toString());


// JSON.stringify() (Best for Complex or Nested Arrays)

const number = [[1, 2], [3, 4], [5, 6]];
console.log(typeof (number));
console.log(number);
console.log(JSON.stringify(number));
console.log(typeof (number));