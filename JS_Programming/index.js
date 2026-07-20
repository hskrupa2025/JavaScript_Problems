console.log(10 + 2 + 3 + 4 + 6)
console.log(34.2 + 12.3)
console.log(+87.2)

console.log(10 - 2 - 3 - 4 - 6)
console.log(34.2 - 12.3)
console.log(-87.2)

console.log(44.3 * 12)

console.log(3 / 2)
console.log(7 / 2)

console.log(5 % 4)
console.log()


//04/05/2026
// Nullish Coalescing

let val = null ?? 12
console.log(val)// it takes right value when we use the null datatype

let val1 = 122 ?? 33
console.log(val1) // it takes left value 

// let val3 = a ?? 11
// console.log(val3) //not defined or undefined

let val4 = (false || true) ?? 14
console.log(val4)

//Unary Operators

let value = 10
console.log(+value)
console.log(-value)
console.log(typeof (value))
val6 = "14"
console.log(-val6)
console.log(+val6)
console.log(typeof (val6))

console.log(10 + "12")// string concatination
console.log(10 - "3") // Arithmetic operator

value = true
console.log(!value)
console.log(!65)

//bitwise operator
let num = 12
console.log(~num)//-13
let num2 = -3
console.log(~(-3))//2
console.log(~10000)//-10001

let a = 15
console.log(a++) //15
console.log(++a)//17 

b = 5
c = 3
val = b++ + ++c + ++b
console.log(val)

x = 2
y = 5
console.log(--y)
console.log(x--)

a1 = 10
b1 = 7
c3 = 3
d4 = 4
val = ++a1 + --c3 + ++b1 + c3++
console.log(val)

