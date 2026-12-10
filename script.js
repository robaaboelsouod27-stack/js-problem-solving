
/*var name = prompt("Enter your name");

var age = Number(prompt("Enter your age"));

var birthYear = 2026 - age;

console.log("Hello " + name + "! You are " + age + " years old and you were born around " + birthYear);*/



/*var egp = Number(prompt("Enter amount in EGP:"));

var usd = (egp / 47.22).toFixed(2);
var eur = (egp / 54.35).toFixed(2);
var gbp = (egp / 61.95).toFixed(2);

console.log(egp + " EGP = $" + usd + " USD, €" + eur + " EUR, £" + gbp + " GBP");*/



/*var num = Number(prompt("Enter a number:"));

if (num % 2 === 0){
    console.log(num + " is an even number");
} else{
    console.log(num + " is an odd number");
}*/



/*var hour = 14;

if (hour >= 0 && hour <= 11){
    console.log("Good morning!");
} else if (hour >= 12 && hour <= 17){
    console.log("Good afternoon!");
} else{
    console.log("Good evening!");
}*/



/*var score1 = Number(prompt("Enter first score:"));
var score2 = Number(prompt("Enter second score:"));
var score3 = Number(prompt("Enter third score:"));
var average = (score1 + score2 + score3) / 3;
var studentStatus = "";

if (average >= 50){
    studentStatus = "Pass";
} else{
    studentStatus = "Fail";
}

console.log("Average: " + average + ", Status: " + studentStatus);*/



/*var num1 = Number(prompt("Enter first number:"));
var num2 = Number(prompt("Enter second number:"));
var operator = prompt("Enter operator (+, -, *, /):");
var result;

switch (operator){
    case "+":
        result = num1 + num2;
        break;
    case "-":
        result = num1 - num2;
        break;
    case "*":
        result = num1 * num2;
        break;
    case "/":
        result = num1 / num2;
        break;
    default:
        console.log("Invalid operator");
}

console.log(num1 + " " + operator + " " + num2 + " = " + result);*/



/*var num = Number(prompt("Enter a number:"));

for (var i = 1; i <= 12; i++){
    console.log(num + " x " + i + " = " + (num * i));
}*/



/*var output = "";

for (var i = 2; i <= 10; i += 2){
    output = output + i;
}

console.log(output);*/



/*var result = 1;

for (var i = 1; i <= 5; i++){
    result = result * i;
}

console.log(result);*/



/*var n = 1;

while (n * n <= 50){
    n++;
}

console.log(n);*/



/*var num1 = Number(prompt("Enter first number:"));
var num2 = Number(prompt("Enter second number:"));

num1 = num1 + num2;
num2 = num1 - num2;
num1 = num1 - num2;

console.log("After Swapping: num1=" + num1 + ", num2=" + num2);*/



/*var age = Number(prompt("Enter your age:"));
var hasTicket = prompt("Do you have a ticket? (yes/no):");
var accessGranted;

if (age >= 18 || hasTicket === "yes"){
    accessGranted = true;
} else{
    accessGranted = false;
}

console.log("Access granted: " + accessGranted);*/



/*var a = Number(prompt("Enter first number:"));
var b = Number(prompt("Enter second number:"));
var c = Number(prompt("Enter third number:"));
var largest;

if (a >= b){
    if (a >= c){
        largest = a;
    } else{
        largest = c;
    }
} else {
    if (b >= c){
        largest = b;
    } else{
        largest = c;
    }
}

console.log("Largest number is: " + largest);*/



/*var hours = Number(prompt("Enter hours worked:"));
var rate = Number(prompt("Enter hourly rate:"));

var regular = 0;
var overtime = 0;
var total = 0; 

if (hours > 40){
    regular = 40 * rate;
    overtime = (hours - 40) * (rate * 1.5);
} else{
    regular = hours * rate;
}

total = regular + overtime; 
console.log("Regular: $" + regular + ", Overtime: $" + overtime + ", Total: $" + total);*/



/*var weight = Number(prompt("Enter weight in kg:"));
var height = Number(prompt("Enter height in meters:"));
var bmi = weight / (height * height);
var category = "";

if (bmi < 18.5) {
    category = "Underweight";
} else if (bmi >= 18.5 && bmi <= 24.9){
    category = "Normal weight";
} else if (bmi >= 25 && bmi <= 29.9){
    category = "Overweight";
} else{
    category = "Obese";
}

console.log("BMI: " + bmi + " - " + category);*/



/*var amount = Number(prompt("Enter purchase amount:"));
var tax = amount * 0.10;
var discount = 0;

if (amount > 100){
    discount = amount * 0.05;
}

var finalPrice = amount + tax - discount;
console.log("Subtotal: $" + amount + ", Tax: $" + tax + ", Discount: $" + discount + ", Final: $" + finalPrice);*/



/*var currentBalance = 500;
var operation = prompt("Choose operation (1: Balance, 2: Withdraw, 3: Deposit):");

switch (operation){
    case "1":
        console.log("Your balance is: $" + currentBalance);
        break;
    case "2":
        var withdrawAmount = Number(prompt("Enter amount to withdraw:"));
        currentBalance = currentBalance - withdrawAmount;
        console.log("Withdrew $" + withdrawAmount + ". New balance: $" + currentBalance);
        break;
    case "3":
        var depositAmount = Number(prompt("Enter amount to deposit:"));
        currentBalance = currentBalance + depositAmount;
        console.log("Deposited $" + depositAmount + ". New balance: $" + currentBalance);
        break;
    default:
        console.log("Invalid operation");
}*/



/*var output = "";

for (var i = 1; i <= 100; i++){
    if (i % 3 === 0 && i % 5 === 0){
        output = output + "FizzBuzz ";
    } else if (i % 3 === 0){
        output = output + "Fizz ";
    } else if (i % 5 === 0){
        output = output + "Buzz ";
    } else{
        output = output + i + " ";
    }
}

console.log(output);*/



/*var rows = Number(prompt("Enter number of rows:"));
var stars = "";

for (var i = 1; i <= rows; i++){
    stars = stars + "*";
    console.log(stars);
}*/



/*var num = prompt("Enter a number:");
var sum = 0;

for (var i = 0; i < num.length; i++){
    sum = sum + Number(num[i]);
}

console.log("Sum of digits: " + sum);*/