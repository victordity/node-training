// LOOP FOR
console.log("Loop For")
let arr = [1, 2, 3, 7, 11]
for (let i = 0, max = arr.length; i < max; i++) {
    console.log(arr[i])
}

// LOOP WHILE
console.log("Loop While")
let i = 0
const max = arr.length
while(i < max) {
    console.log(arr[i])
    i++
}

// MAP
console.log("map")
arr.map(x => console.log(x))

// ForEach
console.log("forEach")
arr.forEach(x => console.log(x))

// Loop for in
console.log("for in")
for (x in arr) {
    console.log(`Item ${x} => ${typeof x}`)
}
