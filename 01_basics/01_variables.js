const accountId = 12456
let accountEmail = "rahul@google.com"
var accountPassword = "12345"         // Nowdays "var" is not used because of scope
accountCity = "Jaiput"   // (not good defined variable like this)
let accountSate; // undefined variable

// accountId = 2 // Value of a cost variable is fixed. It cannot be changed. (not allowed)

accountEmail = "rs@google.com"
accountPassword = "343434"
accountCity = "Varanasi"

console.log(accountId)

/*
Prefer nto to use var
becuase of issue in block scope and functional scope
*/

console.table([accountId, accountEmail, accountPassword, accountCity, accountSate])