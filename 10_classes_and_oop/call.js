function SetUsername(username){
    //complex DB calls
    this.username = username
    console.log("called")
}

function createUser(username, email, password){
    SetUsername.call(this, username)  // without passing this, the funciton is accually called but the after the exectution of the SetUsername function its context is getting remove from the execution context. That's why we need to pass the this of present context to the next one.

    this.email = email
    this.password = password
}

const chai = new createUser("chai", "chai@fb.com", "124")

console.log(chai)