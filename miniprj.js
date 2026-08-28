let students = [
    { id: 101, name: "Rahim", age: 20, department: "CSE" },
    { id: 102, name: "Karim", age: 22, department: "EEE" }
];


// // add student in the students array 

// function addStudent(name, age, dept) {
//     let newId = students.length > 0 ? students[students.length - 1].id + 1 : 101;

//     let newStudent = {
//         id: newId,
//         name: name,
//         age: age,
//         department: dept,
//     };

//     students.push(newStudent);
//     console.log("Student added successfully database.");
// };

// addStudent("Rabby", 25, "CSE");

// function getStudent(id) {
//     for (const student of students) {
//         console.log(student);
//     }
// }
// // console.log(students);

// getStudent();

function addStudent(name, age, dept) {
    let newId = students.length > 0 ? students[students.length - 1].id + 1 : 101;

    let newStudent = { id: newId, name, age, department: dept };
    students.push(newStudent);

    // Template literal use kore variable inject kora
    console.log(`Student ${name} added successfully to the database with ID: ${newId}.`);
}

addStudent("Fajle", 30, "EEE");

console.log(students);