// function outer() {
//     let count = 0;

//     return function inner() {
//         count++;
//         return count;
//     };
// }

// const counter = outer();
// console.log(counter()); // 1
// console.log(counter()); // 2

function bankAccount() {
    let balance = 1000;

    return {
        getBalance: function () {
            return balance;
        }
    };
}

const account = bankAccount();
console.log(account.getBalance());