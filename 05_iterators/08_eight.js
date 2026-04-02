const myNums = [1, 2, 3,]

// const myTotal = myNums.reduce( function (acc, currval) {
//     return acc + currval
// }, 0) // starting value of accumulator "acc"

// console.log(myTotal)

// --> using arrow funciton

const myTotal = myNums.reduce( (acc, currval) => acc + currval, 0)

console.log(myTotal)

const shoppingCart = [
    {
        itemName: "js course",
        price: 2999
    },
    {
        itemName: "jy course",
        price: 999
    },
    {
        itemName: "mobile dev course",
        price: 5999
    },
    {
        itemName: "data science course",
        price: 12999
    },
]

const priceToPay = shoppingCart.reduce( (acc, item) => acc + item.price, 0)

console.log(priceToPay)