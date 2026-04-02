class User {
    constructor(username){
        this.username = username
    }

    logMe(){
        console.log(`Username: ${this.username}`)
    }

    static createId(){
        return`123`
    }
}

const rahul = new User("rahul")
// console.log(rahul.createId()) //=> error --> Due to static keyword, none of the instances can acess this method.


class Teacher extends User {
    constructor(username, email){
        super(username)
        this.email = email
    }
}

const iphone = new Teacher("iphone", "i@phone.com")
console.log(iphone.logMe())
// console.log(iphone.createId()) // Teacher also not access to method createId