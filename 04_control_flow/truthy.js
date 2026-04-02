const userEmail = "r@rahul.ai"

if (userEmail){ // truthy value
    console.log("Got the user email")
} else {
    console.log("Don't have user email")
}


// falsy value 

// false, 0, -0, BigInt 0n, "", null, undefined, NaN 

// else everything is true

// truthy values

// "0", 'fasle', " ", [], {}, function(){}

if (userEmail.length === 0) {
    console.log("Array is empty")
}

const emptyObj = {}

if (Object.keys(emptyObj).length === 0){
    console.log("Object is empty")
}

// Nullish Coalescing Operator (??): null undefined

let val1;
// val1 = 5 ?? 10 //=> 5
// val1 = null ?? 10  //=> 10
// val1 = undefined ?? 15  //=> 15
val1 = null ?? 10 ?? 20  //=> 10

console.log(val1)

//Terniary Operator

// condition ? true : false

const iceTeaPrice = 100
iceTeaPrice <= 80 ? console.log("less than 80") : console.log("greator than 80")