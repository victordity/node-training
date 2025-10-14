

function checkMultiple(value) {
    if (value % 5 === 0) {
        console.log(`${value} is multiple of 5`)
    } else if (value % 3 === 0) {
        console.log(`${value} is multiple of 3`)
    } else if ((value % 3) === 0 && (value % 5) === 0) {
        console.log(`${value} is multiple of 3 and 5`)
    } else {
        console.log(`${value} is not multiple of 3 neither 5`)
    }
}

function checkStatus(status) {
    switch (status.toLowerCase()) {
        case "stop":
            console.log("Stopped!")
            break
        case "start":
            console.log("Lets go!!!")
            break
        default:
            console.log("Running...")
            break
    }
}

module.exports = { checkMultiple, checkStatus }