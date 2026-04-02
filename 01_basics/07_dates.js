// Dates

let myDate = new Date()
console.log(myDate)
console.log(myDate.toString())

console.log(myDate.toDateString())
console.log(myDate.toLocaleDateString())

console.log(typeof myDate)


// // let myCreatedDate = new Date(2026, 3, 20)
// console.log(myCreatedDate.toDateString()) // Mon Apr 20 2026  Note: In JS Month starts from 0.

// // let myCreatedDate = new Date(2026, 3, 20, 5, 3)
// console.log(myCreatedDate.toLocaleString())

let myCreatedDate = new Date("2025-3-20")
// console.log(myCreatedDate.toLocaleString()) // Now, in this format the month starts from 1.

let myTimeStampt = Date.now()
// console.log(myTimeStampt)
// console.log(myCreatedDate.getTime())

// console.log(Math.floor(Date.now()/1000)); // convert ms -> seconds

let newDate = new Date()
console.log(newDate.toString())

console.log(newDate.getMonth() + 1 )
console.log(newDate.getDay())

// ${newDate.getDay()} and the time.

newDate.toLocaleString('default', {
    weekday: "long", 
    timeZone: ''
})