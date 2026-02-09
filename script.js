// Task 1: Custom Array Filter

// This function filters elements from an array
// based on a callback condition
function customFilter(arr, callback) {
    let filteredArray = [];

    for (let i = 0; i < arr.length; i++) {
        if (callback(arr[i])) {
            filteredArray.push(arr[i]);
        }
    }

    return filteredArray;
}

// Callback function to check if a number is even
function isEven(num) {
    return num % 2 === 0;
}

// Test data
let numbers = [1, 2, 3, 4, 5, 6];
let evenNumbers = customFilter(numbers, isEven);

// Expected Output: [2, 4, 6]
console.log(evenNumbers);



// Task 2: Countdown Timer

// This function counts down from a given number to 0
// and executes a callback every second
function countdown(start, callback) {
    let current = start;

    const timer = setInterval(function () {
        callback(current);
        current--;

        if (current < 0) {
            clearInterval(timer);
        }
    }, 1000);
}

// Callback function to display the number
function displayNumber(num) {
    console.log(num);
}

// Expected Output: 5 4 3 2 1 0 (1-second interval)
countdown(5, displayNumber);



// Task 3: Simple Event Listener


// This function creates a button and attaches a click event
function createButton(buttonText, callback) {
    let button = document.createElement("button");
    button.textContent = buttonText;

    button.addEventListener("click", callback);
    document.body.appendChild(button);
}

// Callback function for button click
function buttonClicked() {
    console.log("Button Clicked!");
}

// Create button
createButton("Click Me", buttonClicked);



// Task 4: Task Runner


// This function runs tasks one by one with a 1-second delay
function runTasks(tasks) {
    let index = 0;

    function runNextTask() {
        if (index < tasks.length) {
            tasks[index](); // Execute current task
            index++;
            setTimeout(runNextTask, 1000);
        }
    }

    runNextTask();
}

// Individual tasks
function task1() {
    console.log("Task 1 completed");
}

function task2() {
    console.log("Task 2 completed");
}

function task3() {
    console.log("Task 3 completed");
}

// Run all tasks
runTasks([task1, task2, task3]);



// Task 5: Interactive Quiz Game (Extra Miles)


// This function asks a question and checks the answer
function askQuestion(question, choices, correctAnswer, callback) {
    console.log(question);

    for (let i = 0; i < choices.length; i++) {
        console.log((i + 1) + ". " + choices[i]);
    }

    let yourAnswer = prompt("Enter your answer:");
    let isCorrect = yourAnswer === correctAnswer;

    callback(isCorrect);
}

// Callback function to display result
function checkAnswer(isCorrect) {
    if (isCorrect) {
        console.log("Correct!");
    } else {
        console.log("Wrong!");
    }
}

// Start quiz
askQuestion("What is 2 + 2?", ["1", "2", "3", "4"],"4", checkAnswer);
