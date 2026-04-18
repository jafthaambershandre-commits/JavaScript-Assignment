/* Question 1: Control Flow & Conditional Logic */

let score = 60;

let grade;

switch (true) {
    case (score >= 90 && score <= 100):
        grade = "A";
        break;
    case (score >= 80 && score <= 89):
        grade = "B";
        break;
    case (score >= 70 && score <= 79):
        grade = "C";
        break;
        case (score >= 60 && score <= 69):
            grade = "D";
            break;
    case (score >= 0 && score <= 59):
        grade = "F";
}

console.log("Grade: ", grade);

//Ternary Operator to check pass/fail
let result = (score >= 60) ? "Pass" : "Fail";
console.log("Result: ", result);

/* Question 2: Type Conversion , Truthy/Falsy Values */

let input = "25";
let numberValue = Number(input);

console.log("Converted Number: ", numberValue);

let values = [0, "", "hello", null, undefined, NaN];

for (let i = 0; i < values.length; i++) {
    if (values[i]) {
        console.log(values[i], "is truthy");
    } else {
        console.log(values[i], "is falsy");
    }
}

/* Question 3: Functions & Logical Operators */

function greetingBoth(name, isMorning) {
    return isMorning && `Good morning, ${name}!` || `Hello, ${name}!`;
}

console.log(greetingBoth("Shandre Jaftha", true)); 
console.log(greetingBoth("Shandre Jaftha", false));

/* Question 4: Objects & Methods */

let post = {
    username: "ShandreJaftha",
    caption: "Soon to be a full stack developer!",
    likes: 1000,
    comments: ["Me too!", "Which bootcamp are you attending?", "How long have you been coding?"],

    addLike: function() {
        this.likes += 1;
    }
};

post.addLike();
console.log("Updated Likes: ", post.likes);

let { username, caption } = post;
console.log("Username: ", username);
console.log("Caption: ", caption);

/* Question 5: Loops, Spread Operator & Pattern Printing */

let arr1 = [1, 2, 3];
let arr2 = [4, 5, 6];
let combinedArr = [...arr1, ...arr2];

console.log("Combined Array: ", combinedArr);

let rows = 5;
for (let i = 1; i <= rows; i++) {
    let line = "";

    for (let spaces = 1; spaces <= (rows - i); spaces++) {
        line += " ";
    }

    for (let stars = 1; stars <= i; stars++) {
        line += "*";
        if (stars < i) line += " ";
    }

    console.log(line);
}

// While loop to print numbers from 10 to 1

let num = 10;

while (num >= 1) {
    console.log(num);
    num--;
}