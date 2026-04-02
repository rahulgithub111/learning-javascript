let myName = "rahul    "
let myChannel = "chai        "

// console.log(myName.trim().length);
console.log(myName.length);

let myHeros = ["thor", "spiderman"]

let heroPower = {
    thor: 'hammer',
    spiderman: "sling",

    getSpiderPower: function(){
        console.log(`Spidy power is ${this.spiderman}`)
    }
}


Object.prototype.rahul = function(){
    console.log(`rahul is present in all objects`)
}

Array.prototype.heyRahul = function(){
    console.log(`Rahul says hello`)
}

heroPower.rahul()

myHeros.heyRahul()

// heroPower.heyRahul() // heyRahul is the method of Array only

// inheritance

const User = {
    name: "chai",
    email: "chai@google.com"
}

const Teacher = {
    makeVideo: true
}

const TeachingSupport = {
    isAvailable: false
}

const TASupport = {
    makeAssignment: 'JS assignment',
    fullTime: true,
    __proto__: TeachingSupport
}

Teacher.__proto__ = User // Now teacher can access all the properties of user

// modern syntax
Object.setPrototypeOf(TeachingSupport, Teacher) // now teachersupport can access all the properties of teacher


let anotherUsername = "ChaiAurCode       "

String.prototype.trueLength = function(){
    console.log(`${this}`)
    console.log(`${this.name}`)
    console.log(`True length is: ${this.trim().length}`)
}

anotherUsername.trueLength()

"rahul".trueLength()
"iceTea      ".trueLength()