let prompt = require("prompt-sync")();
let n = Number(prompt("enter a number:"));
let rem,sum=0,square= n*n;
while(square>0){//remeber here square used not a number
      rem = square%10; 
      sum = sum+rem;  
      square = Math.floor(sqaure/10); //maily maath.floor is used for convert the decimal to integer number

}
if(sum == n){ // here we compare the sum of the square == original num
    console.log("neon number!")
}else{
    console.log("not a number!")
}