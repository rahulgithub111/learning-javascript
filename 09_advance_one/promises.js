// fetch('https://something.com').then().catch().finally()


// Promise One
const promiseOne = new Promise(function(resolve, reject){
    //Do an async task
    // DB calls, cryptogrphy, network calls
    setTimeout(function (){
        console.log('Async call is complete');
        resolve()
    }, 1000)
})

promiseOne.then(function(){
    console.log("Promise comsumed");
})


// Promise Two
new Promise(function(resolve, reject){
    setTimeout(function(){
        console.log('Async task 2')
        resolve()
    }, 1000)
}).then(function(){
    console.log("Async 2 resolved")
})


// Promise Three
const promiseThree = new Promise(function(resolve, reject){
    setTimeout(function(){
        resolve({username: "chai", email: "chai@example.com"})
    }, 1000)
})


promiseThree.then(function(user){
    console.log(user)
})


// Promise Four
const promiseFour = new Promise(function(resolve, reject){
    setTimeout(function(){
        let error = true;
        if(!error){
            resolve({username: "rahul", passworad: "123"})
        } else {
            reject('ERROR: Something went wrong')
        }
    }, 1000)
})

promiseFour
.then((user)=> {
    console.log(user);
    return user.username
})
.then((username) => {
    console.log(username);
    
})
.catch(function(error){
    console.log(error)
}).finally(() => console.log("The promise is either resolved or rejected"))


// Promise Five
const promiseFive = new Promise(function(resolve, reject) {
    setTimeout(function(){
        let error = true;
        if(!error){
            resolve({username: "javascript", passworad: "123"})
        } else {
            reject('ERROR: JS went wrong')
        }
    }, 1000)
});

async function consumePromiseFive(){
    try {
        const resposne = await promiseFive
        console.log(resposne)
    } catch (error) {
        console.log(error)
    }
}

consumePromiseFive()

//Fetching data from API using Async/Await and Try/Catch

// async function getAllUsers (){
//     try {
//         const response = await fetch('https://jsonplaceholder.typicode.com/users')
//         // console.log(response)
//         const data = await response.json()
//         console.log(data)
//     } catch (error) {
//         console.log("E: ", error)
//     }
// }

// getAllUsers()


// Fetching data from API using fetch
fetch('https://jsonplaceholder.typicode.com/users')
.then((response) => {
    return response.json()
})
.then(() => (
    console.log(data)
))
.catch((error) => console.log(error))