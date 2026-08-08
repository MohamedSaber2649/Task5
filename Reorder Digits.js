function reorderDigits(arr, direction) {
    return arr.map((e) => {
        if (direction == "asc") return Number(String(e).split("").sort((a, b) => a - b).join(""))
        return Number(String(e).split("").sort((a, b) => b - a).join(""))
    })
}
console.log(reorderDigits([515, 341, 98, 44, 211], "asc"))
console.log(reorderDigits([515, 341, 98, 44, 211], "desc"))
