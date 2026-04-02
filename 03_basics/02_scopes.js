

// if (true){
//     let a = 10
//     const b = 20
//     var c = 30
// }

// // console.log(a)
// // console.log(b)
// console.log(c)  // => 30


let a = 300
if(true){
    let a = 100
    console.log("Inner scope: ", a)
}

// console.log("Global Scopre: ", a)


function one(){
    const username = "rahul"

    function two(){
        const website = "youtube"
        console.log(username)
    }
    // console.log(website)  //=> webstie can not be accessed outside the scope

    two()
}

// one()

if(true){
    const username = "rahul"
    if(username === "rahul"){
        const website = " youtube"
        console.log(username + website)
    }

    // console.log(website) // not accessable
}

// console.log(username) // not accessable


// +++++++++++++++++++++++++++++++++++++++++++ interesting ++++++++++++++++++++++++++++++++

console.log(addone(5))
function addone(num){
    return num + 1
}


addTwo(5) // this will give an Error because the function is declared via hosting.
const addTwo = function(num){
    return num +2
}
