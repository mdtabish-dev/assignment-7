// Question no 1

let marks1 = +prompt("Enter marks of subject 1:");
let marks2 = +prompt("Enter marks of subject 2:");


let totalMarks = marks1 + marks2 ;
let percentage = (totalMarks / 200) * 100;


if(percentage>=85){
    alert(`A+ grade\nOutstanding Performance`);
}
else if(percentage>=70 && percentage<85){
    alert(`A grade\nExcellent Performance`);
}
else if(percentage>=50 && percentage<70){
    alert(`B grade\nGood Performance`);
}
else if(percentage>=40&& percentage<50){
    alert(`C grade\nAverage Performance`);
}

else{
    alert(`F grade\nFail`);
}

// Question no 2

let storedEmployeeId = 'admin';
let storedAccessPassword = 'admin123';

let employeeId = document.getElementById("employeeId").value;
let accessPassword = document.getElementById("accessPassword").value;
let loginAttempt = 0;
function login() {
    if (employeeId === storedEmployeeId && accessPassword === storedAccessPassword) {
        alert("Login successful! Welcome back");
    } else {
        alert("Invalid Employee ID or Access Password. Please try again.");
        loginAttempt++;
    }
    if(loginAttempt>2){
        alert("Too many attempts")
        document.getElementById("loginButton").disabled=true;
    }


}

// Question no 3

let products = {
    laptop: 5500,
    mobile: 3500,
    headphones: 1200,
    tablet: 2500,
};

alert(`Available Products:
laptop = 5500
mobile = 3500
headphones = 1200
tablet = 2500`);

let totalProducts = +prompt("How many products do you want to buy?");
let totalBill = 0;
let discount = 0;

for (let i = 1; i <= totalProducts; i++) {
    let productName = prompt("Enter product name:").toLowerCase();
    let price = products[productName];

    if (price === undefined) {
        alert("Product not available");
    }
    else {
        totalBill = totalBill + price;

        if (price > 4000) {
            alert("Premium Product Selected");
        }
    }
}

if (totalBill > 5000) {
    discount = totalBill * 0.15;
}
else if (totalBill > 3000) {
    discount = totalBill * 0.10;
}

let finalBill = totalBill - discount;

alert(`Total Bill: ${totalBill}
Discount: ${discount}
Final Bill: ${finalBill}`);


// Question no 4

let workingHours = +prompt("Enter working hours:");

if (workingHours < 0 || workingHours > 24) {
    alert("Invalid hours. Please enter hours between 0 and 24.");
}
else {
    if (workingHours > 10) {
        alert("Overtime Detected");
    }

    if (workingHours >= 8) {
        alert("Full working day completed");
    }
    else if (workingHours >= 4 && workingHours <= 7) {
        alert("Partially present");
    }
    else {
        alert("Absent");
    }
}

// Question no 5

let password = prompt("Enter your password:");
let strength = "";

let letters = /[a-zA-Z]/.test(password);
let numbers = /[0-9]/.test(password);

if (password.length < 6) {
    strength = "Weak Password";
}
else if (letters && numbers) {
    strength = "Strong Password";
}
else if (letters) {
    strength = "Medium Password";
}

if (password.includes("123")) {
    alert("Avoid common patterns");
}

alert(strength);

// Question no 6


let balance = 10000;

let depositAmount = +prompt('Enter your deposit ammount:')

if (depositAmount <= 0) {
    alert('Invalid deposit amount. Please enter a positive value.');
}
else {
    balance = balance + depositAmount;
}

if (depositAmount > 20000) {
    alert('Large deposit detected');
}
if (balance > 100000) {
    alert('High account balance');
}
alert(`Final Balance: ${balance}`);

// Question no 7

let presentdays = +prompt("Enter number of days you were present :");
let totalDays = 30;
let attendancePercentage = (presentdays / totalDays) * 100;

if (attendancePercentage >= 75) {
    alert("Attendance is good. You are eligible");
}
else if (attendancePercentage >= 50 && attendancePercentage < 75) {
    alert("Warning: Your attendance is below the required threshold. Please improve your attendance to avoid consequences.");
}
else {
    alert("Attendance is poor. You are not eligible.");
}

// Question no 8

let mobileBrands = ["Samsung", "iPhone", "Vivo", "Oppo", "Infinix"];
let mobilePrices = [75000, 150000, 45000, 35000, 18000];

let selectedBrand = prompt("Enter mobile brand name:");
let brandIndex = -1;

for (let i = 0; i < mobileBrands.length; i++) {
    if (selectedBrand.toLowerCase() === mobileBrands[i].toLowerCase()) {
        brandIndex = i;
        break;
    }
}

if (brandIndex === -1) {
    alert("Brand not available");
}
else {
    let price = mobilePrices[brandIndex];
    alert(`Price: ${price}`);

    if (price > 50000) {
        alert("High-End Device");
    }
    else if (price >= 20000 && price <= 50000) {
        alert("Mid-Range Device");
    }
    else {
        alert("Budget Device");
    }

    if (brandIndex === 0) {
        alert("Top Selling Brand");
    }
}

// Question no 9

let correctAnswers = ["islamabad", "7", "javascript"];
let score = 0;

let answer1 = prompt("What is the capital of Pakistan?");
let answer2 = prompt("How many days are there in a week?");
let answer3 = prompt("Which language is used to make web pages interactive?");

if (answer1.toLowerCase() === correctAnswers[0]) {
    score++;
}

if (answer2.toLowerCase() === correctAnswers[1]) {
    score++;
}

if (answer3.toLowerCase() === correctAnswers[2]) {
    score++;
}

if (score === 3) {
    alert("Excellent Performance");
    alert("Perfect Score");
}
else if (score === 2) {
    alert("Good Job");
}
else if (score === 1) {
    alert("Needs Improvement");
}
else {
    alert("Try Again");
}

// question no 10

let item1 = +prompt("Enter price of item 1:");
let item2 = +prompt("Enter price of item 2:");
let item3 = +prompt("Enter price of item 3:");

if (item1 <= 0 || item2 <= 0 || item3 <= 0) {
    alert("Invalid price entered");
}
else {
    let totalBill = item1 + item2 + item3;
    let discount = 0;

    if (item1 > 2000 || item2 > 2000 || item3 > 2000) {
        alert("Expensive Item Included");
    }

    if (totalBill > 5000) {
        discount = totalBill * 0.15;
    }
    else if (totalBill > 3000) {
        discount = totalBill * 0.10;
    }

    let finalBill = totalBill - discount;

    alert(`Final Bill: ${finalBill}`);
}
