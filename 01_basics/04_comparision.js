// console.log(2 > 1);
// console.log(2 >= 1);
// console.log(2 < 1);
// console.log(2 == 1)
// console.log( 2 != 1)

// console.log("2" > 1);   // => true   Js converts string to number
// console.log("02" > 1)   // => true

console.log(null > 0);    //=> false
console.log(null == 0);   //=> false
console.log(null >= 0);   //=> true


// sometime null is converted to 0 and sometime time to NaN
/* 
The reason is that an equality check == and comparisons > < >= <= work differently.
Comparisons convert null to a number, treating it as 0.
That's why (3) null >= 0 is true and (1) null > 0 is false.
*/

console.log(undefined == 0); //=> false
console.log(undefined < 0);
console.log(undefined > 0);


// Strict Check (===)

console.log ("2" === 2); //=> false   // === check datatype along with value.