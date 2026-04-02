const score = 334
console.log(score)

const balance = new Number(100) // explicitly Defining Datatype
console.log(balance)

console.log(balance.toString())
console.log(balance.toFixed(2)) // => 100.00

const otherNumber = 123.8966

console.log(otherNumber.toPrecision(3))

const hundreds = 1000000
console.log(hundreds.toLocaleString())
console.log(hundreds.toLocaleString('en-IN'))

console.log(Number.MAX_VALUE)

// ++++++++++++++++++++++++++++++++ Maths +++++++++++++++++++++++++++++++++++++++++++++

console.log(Math)
console.log(Math.abs(-4)) //=> 4

console.log(Math.round(4.3)) //=> 4

console.log(Math.ceil(4.3)) //=> 5
console.log(Math.floor(4.3)) //=> 4

console.log(Math.min(4, 5, 2, 6)) //=> 2


console.log("Random")
console.log(Math.floor(Math.random()*10) + 1)

const min = 10;
const max = 20; 

console.log(Math.floor(Math.random() * (max - min +1)) + min)
