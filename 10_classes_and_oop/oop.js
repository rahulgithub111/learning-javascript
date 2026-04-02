// object leteral

const user ={
    username: "rahul",
    loginCount: 8,
    signedIn: true,

    getUserDetails: function(){
        // console.log("Got user detail from database")
        // console.log(`Username: ${this.username}`)
        console.log(this);

    }
}

// user.getUserDetails()

// console.log(this)

// const promiseOne = new Promise()  // new is the constructor function
// const date = new Date()


function User(username, loginCount, isLoggedIn){
    this.username = username;
    this.loginCount = loginCount;
    this.isLoggedIn = isLoggedIn

    this.greeting = function(){
        console.log(`Welcome ${this.username}`)
    }

    // return this  // by default it get returned
}

const userOne = new User("rahul", 12, true)
const userTwo = new User("ChaiaurCode", 11, false) // values are overwriten ove userOne
console.log(userOne.constructor);
console.log(userTwo)

// new
// created an empty object also known as node
// construction function called by the "new" keyword

// instanceof in javascript need to learn by yourself