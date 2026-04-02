// Primitive Datatype  (call by value)

// 7 types : String, Number, Boolean, null, undefined, Symbol, BigInt


const score = 100
const scoreValue = 100.3

const isLoggedIn = false
const outsideTemp = null  // on checking the datatype of null we will get "Object" datatype
let userEmail; // undefined

const id = Symbol('123')
const anotherId = Symbol('123')

console.log(id === anotherId) //=> false

const bigNumber = 23834874587343934n


// Non Primitvie Datatype (call by Reference)

// The datatype of all non-privitive datatypes is Object.

// Array, Objects, Funstions

const heros = ["shaktiman", "naagraj", "doga"] //=> Array

let myObj = {
    name: "rahul",
    age: 22
}


const myFunction = function(){
    console.log("hello world");
}


console.log(typeof bigNumber)


// +++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++

/* Stack (Primitive), Heap (Non-Primitive) */

let myYoutubename = "mahadev"

let anotherName = myYoutubename    // passed a copy of myYoutuve name. (pass by value)
anotherName = "Har Har Mahadev"

console.log(myYoutubename);
console.log(anotherName);

let userOne = {
    name: "rahul",
    age: 25
}

let userTwo = userOne      //passed reference to the userOne (pass by reference)

userTwo.name = "raju"

console.log(userOne.name);
console.log(userTwo.name)