function isRepdigit(num) {
    let newString = String(num).split("")
    return newString.every(e => e == newString[0]) // to check on every element on array is equal the first digit
}
console.log(isRepdigit(6))
console.log(isRepdigit(666))
console.log(isRepdigit(6666))
console.log(isRepdigit(1001))
console.log(isRepdigit(-11))