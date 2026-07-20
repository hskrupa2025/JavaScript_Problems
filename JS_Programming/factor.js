// factor of a number/
// we need to install prompt-sync package to take input from user
//sometimes node js not excutes that time , excute this command in windows powershell Set-ExcutionPolicy RemoteSigned
const prompt = require("prompt-sync")();
let n = Number(prompt("Enter a number:"))
for (let i = 1; i <= n; i++) {
    if (n % 1 == 0) {
        console.log(i)
    }
} 
