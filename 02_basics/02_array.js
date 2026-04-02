const marvel_heros = ["thor", "ironman", "spiderman"]
const dc_heros = ["superman", "flash", "batman"]


// marvel_heros.push(dc_heros) // this will push Arrays inside the Array.
// console.log(marvel_heros)

// console.log(marvel_heros[3][1])

const all_heros = marvel_heros.concat(dc_heros)  // this will concat the two array and returns a new array
// console.log(all_heros)

const all_new_heros = [...marvel_heros, ...dc_heros] // using this method we can concat multiple arrays.
// console.log(all_new_heros)

const another_array = [1, 2, 3, [4, 5, 6], 7, [6, 7, [4, 5]]]

const real_another_array = another_array.flat(Infinity) // Returns a new array with all sub-array elements concatenated into it recursively up to the specific depth.
console.log(real_another_array)


console.log(Array.isArray("rahul")); //=> false
console.log(Array.from("rahul"))
console.log(Array.from({name: "rahul"})) // this will return as empty array, we need to specify wheather we need array of key or value.


let score1 = 100
let score2 = 200
let score3 = 300

console.log(Array.of(score1, score2, score3))