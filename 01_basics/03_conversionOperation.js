let score = "33abc"


console.log(typeof score) // =stirng

let valueInNumber = Number(score) // JS convert everything so check afer converting. (null will be converted to 0)

console.log(typeof valueInNumber) //=> number
console.log(valueInNumber) //value converted to NaN //=> NaN (Not a Number)


// "33" => 33
// "33abc" => NaN 
// true => 1; false => 0

let isLoggedIn = 1

let booleanIsLoggedIn = Boolean(isLoggedIn) 
console.log(booleanIsLoggedIn)  //=> true

// 1 => true; 0 => false
// "" => false
// "rahul" => true

let someNumber = 33

let stringNumber = String(someNumber)
console.log(stringNumber)                //=> 33
console.log(typeof stringNumber) //=> string


// ***************************** Operations ********************************

let value = 3
let negValue = -value
console.log(negValue)

// console.log(2+2)
// console.log(2-2)
// console.log(2*2)
// console.log(2**2)
// console.log(2/3)
// console.log(2%3)

let str1 = "rahul"
let str2 = " singh"

let str3 = str1 + str2
console.log(str3) //=> rahul singh


console.log("1" + 2)      // => 12
console.log(1 + "2")      // => 12
console.log("1" + 2 + 2)  // => 122
console.log(1 + 2 + "2")  // => 32

console.log(true);        // => ture