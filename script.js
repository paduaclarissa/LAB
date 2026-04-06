console.log("--- STEP 2: Conditionals ---");
let score = 85;

if (score >= 90) {
    console.log("Grade: A - Excellent work!");
} else if (score >= 80) {
    console.log("Grade: B - Good job!");
} else {
    console.log("Grade: C - Keep practicing.");
}

console.log("\n--- STEP 3: Loops ---");

console.log("Counting using for loop:");
for (let i = 1; i <= 5; i++) {
    console.log("Number:", i);
}

console.log("Message using while loop:");
let count = 3;
while (count > 0) {
    console.log("Countdown:", count);
    count--;
}

console.log("\n--- STEP 4: Functions ---");

function calculateTotal(price, quantity) {
    return price * quantity;
}

let totalOrder = calculateTotal(150, 3);
console.log("Total Order Price:", totalOrder);

function greetUser(name) {
    console.log("Hello, " + name + "! Welcome to the JS Lab.");
}

greetUser("Clarissa");