// const tinderuser = new Object()  //Singleton Object.
const tinderuser = {}

tinderuser.id = "123abc"
tinderuser.name = "Sammy"
tinderuser.isLoggedIn = false

// console.log(tinderuser)


const regularUser = {
    email:  "some@gmail.com",
    fullname: {
        userfullname: {
            firstname: "rahul",
            lastname: "singh"
        }
    }
}

// console.log(regularUser.fullname.userfullname.firstname);

const obj1 = {
    1: "a",
    2: "b"
}

const obj2 = {
    3: "a",
    4: "b"
}

// const obj3 = {obj1, obj2} // This will put oject inside object.

// const obj3 = Object.assign({}, obj1, obj2) // {} this is target

const obj3 = {...obj1, ...obj2}
// console.log(obj3)

const users = [
    {
        id: 1, 
        email: "r@gamil.com"
    },
    {
        id: 2, 
        email: "r@gamil.com"
    },
    {
        id: 3, 
        email: "r@gamil.com"
    }
]

// console.log(users[1].email)

// console.log(tinderuser);

// console.log(Object.keys(tinderuser)) // this will return an array of keys.
// console.log(Object.values(tinderuser))
// console.log(Object.entries(tinderuser))  // this will array inside an array with key and value

// console.log(tinderuser.hasOwnProperty('isLoggedIn'))


const course = {
    coursename: "js in hindi", 
    price: '999',
    courseInstructor: "hitesh"
}

// course.courseInstructor

const {courseInstructor: instructor} = course
// console.log(courseInstructor)
console.log(instructor)


// {
//     "name": "rahul",
//     "coursename": "js in hindi", 
//     "price": "free"
// }

[
    {},
    {},
    {}
]