// perfect number
//  
const prompt = require("prompt-sync")();
let n = Number(prompt("Enter a number:"))
let sum = 0;
for (let i = 1; i < n; i++) {

    if (n % i == 0) {
        sum = sum + i;
    }
}
if (sum == n) {
    console.log("perfect num");
}
else {
    console.log("not a perfect number")
}