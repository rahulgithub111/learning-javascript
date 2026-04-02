const name = "rahul"
const repoCount = 50

// console.log(name + repoCount + " value");   // not a good way of writing


console.log(`Hello my name is ${name} and my repo count is ${repoCount}`); // String Interpolation => modern or better way of writing

const gameName = new String('rahul')

console.log(gameName)

console.log(gameName[0])

const newName = new String('rahul-sing-patel')

console.log(newName.length)
console.log(newName.charAt(2))
console.log(newName.charCodeAt(2))
console.log(newName.codePointAt(2))
console.log(newName.at(2))
console.log(newName[2])