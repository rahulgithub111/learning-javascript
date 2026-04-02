// arrays

const myArr = [0, 1, 2, 3, 4, 5]
// console.log(myArr[3])

// If you copy the arrays, it creates the shallow copy of the arrays. If you change the copy of the array the changes will occur in original array too. 

const myHeros = ["shaktiman", "nagraaj"]

const myArr2 = new Array(1, 2, 3, 4)

// Array methods

// myArr.push(6)
// myArr.push(7)
// myArr.pop()


myArr.unshift(9)    // add element at the start off the array
myArr.shift()       // remove the first value of the array



// console.log(myArr.includes(9)) //=> false (boolean output)
// console.log(myArr.indexOf(9))  //=> -1

const newArr = myArr.join()  // Join the array into string.

// console.log(myArr)
// console.log(newArr)
// console.log(typeof newArr)

// +++++++++++++++++++++++++++++++++++++++++++++++++++++  slice, splice  +++++++++++++++++++++++++++++++++++++++++++++++++++++

console.log("A ", myArr)
 
const myn1 = myArr.slice(1,3) // slice make a copy of subset array and do not make any changes in the original array.

console.log(myn1)
console.log("B ", myArr)

const myn2 = myArr.splice(1,3) // splice remove the subset array from the orignal array including the mentioned index and changes the original array that only have of left elements.
console.log(myn2)
console.log("original array ", myArr)

