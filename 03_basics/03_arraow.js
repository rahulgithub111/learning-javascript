const user = {
    username: "rahul",
    price: 999,

    welcomeMessage: function() {
        console.log(`${this.username}, welcome to website`)
        console.log(this)
    }

}

// user.welcomeMessage()
// user.username = "sam"
// user.welcomeMessage()


// console.log(this) //=> {}

// function chai() {
//     let username = "rahul"
//     console.log(this.username) // => undefined
// }

// chai()


// const chai = function () {
//     let username = "rahul"
//     console.log(this.username) // => undefined
// }

const chai = () => {
    let username = "rahul"
    console.log(this)
}

// chai()

// const addTwo = (num1, num2) => {
//     return num1 + num2
// }

// const addTwo = (num1, num2) => num1 + num2 // implicit return

// const addTwo = (num1, num2) => (num1 + num2) // no need of return keyword while using parathesis

const addTwo = (num1, num2) => ({username: "rahul"}) // to return an object we need to wrap it into the paranthesis

console.log(addTwo(3, 4))

const myArray = [1, 2, 3, 4, 5]

// myArray.forEach(() => ())