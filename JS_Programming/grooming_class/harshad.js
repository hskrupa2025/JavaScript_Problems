let prompt = require("prompt-sync")();
let num = Number(prompt("Enter a number:"));
let sum = 0, rem, temp = num;
while (num > 0) {
    rem = num % 10;
    sum = sum + rem;
    num = Math.floor(num / 10);
}
if (temp % sum == 0) {
    console.log("Harshad number!")
} else {
    console.log("not a harshad number!")
}