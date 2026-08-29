console.log("TO DO Start!");

let taskInput = document.getElementById("taskInput");
let addBtn = document.getElementById("addBtn");
let taskList = document.getElementById("taskList");

// console.log(taskInput, addBtn, taskList);

// let taskInputAlt = document.querySelector("button");
// let taskInputAlt = document.querySelector("#addBtn");

// console.log(taskInputAlt);


// addBtn.addEventListener("click", function () {
//     console.log("Button Clicked");
// });

addBtn.addEventListener("click", () => {
    console.log(taskInput.value);
});

taskInput.addEventListener("keydown", (event) => {
    if (event.key === "Enter") {
        console.log("Enter Passed ", taskInput.value);
    }
})