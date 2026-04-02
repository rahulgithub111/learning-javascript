class User {
    constructor(username){
        this.username = username
    }

    logMe(){
        console.log(`USERMAN is ${this.username}`)
    }
}

class Teacher extends User{
    constructor(username, email, password){
        super(username)
        this.email = email
        this.password = password
    }

    addCourse(){
        console.log(`A new course was added by ${this.username}`)
    }
}

const chai = new Teacher("chai", "chai@teacher.com", "123")

chai.addCourse()
chai.logMe()      // Teacher has the access to the methods of the User

const masalaChai = new User("masalsChai")

// masalaChai.addCourse()   // User does not has the access to the Teacher methods
masalaChai.logMe()

console.log(chai === masalaChai) //=> false
console.log(chai === Teacher) //=> false

console.log(chai instanceof Teacher) //=> true
console.log(chai instanceof User) //=> true
