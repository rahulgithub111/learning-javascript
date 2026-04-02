// singleton

// object literals
// Object.create 


const mySym = Symbol('key1')

const JsUser = {
    name: "Rahul",
    "full name": "Rahul Singh",  // now this can not be accessed using "."
    [mySym]: "mykey1",     // now we are reffering to the symbol
    age: 25, 
    location: "Varanasi",
    email: "rahul@google.com",
    isLoggedIn: false,
    lastLoginDays: ["Monday", "Saturday"]
}

// console.log(JsUser.email)
// console.log(JsUser["email"])  // square notation
// // console.log(JsUser.full name)
// console.log(JsUser["full name"])

// console.log(JsUser[mySym])   // how to access symbol.


JsUser.email = "rahul@chatgpt.com"
// Object.freeze(JsUser)                // Now we can not change the value of the object.
JsUser.email= "rahul@microsoft.com"

// console.log(JsUser)


JsUser.greeting = function (){
    console.log("Hello JS User")
}

// console.log(JsUser.greeting)  // Function returned back; function is not executed.
// console.log(JsUser.greeting())

JsUser.greetingTwo = function(){
    console.log(`Hello JS user, ${this.name}`)
}

console.log(JsUser.greeting())
console.log(JsUser.greetingTwo())