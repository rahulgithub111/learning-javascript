// Immediately Invoked Function Expression (IIFE)

(function chai() {
    // named IIFE
    console.log(`DB CONNECTED`);
})(); // ";" is neccessory to end the process

// ()()

( (name) => {
    console.log(`DB CONNECTED TWO ${name}`)
}) ("rahul"); 