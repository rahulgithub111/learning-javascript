// if

if (condition){

}


const balance = 100

if (balance > 500) console.log("test") // Implicit 


if (balance < 500) {
    console.log("less than 500")
} else if (balance < 750){
    console.log("less than 750")
} else if (balance < 900){
    console.log("less than 900")
} else {
    console. log("less than 1200")
}

const userLoggedIn = true
const debitCard = true
const loggedInFromGoogle = true
const loggedInFromEmail = true

if (userLoggedIn && debitCard){
    console.log("Allow to but course")
}

if (loggedInFromGoogle || loggedInFromEmail){
    console.log("user logged in")
}