

console.log("=== EXERCÍCIOS SOBRE BOOLEAN ===")

// 1. DECLARAÇÃO E INICIALIZAÇÃO
console.log("1. Declaração e Inicialização:")
let isActive = true
let isCompleted = false
let hasPermission = Boolean(1)
let isEmpty = Boolean(0)

console.log("isActive:", isActive, "-Tipo:", typeof isActive)
console.log("isCompleted:", isCompleted, "-Tipo:", typeof isCompleted)
console.log("hasPermission:", hasPermission)
console.log("isEmpty:", isEmpty)
console.log()

// 2. CONVERSÕES PARA BOOLEAN
console.log("2. Conversões para Boolean:")
console.log("Valores False:")
console.log("Boolean('')", Boolean(""))
console.log("Boolean(0):", Boolean(0))
console.log("Boolean(-0)", Boolean(-0))
console.log("Boolean(null):", Boolean(null))
console.log("Boolean(undefined):", Boolean(undefined))
console.log("Boolean(NaN):", Boolean(NaN))
console.log("Boolean(false):", Boolean(false))

console.log("\nValores True:")
console.log("Boolean('texto'):", Boolean("texto"))
console.log("Boolean(1):", Boolean(1))
console.log("Boolean(-1):", Boolean(-1))
console.log("Boolean([]):", Boolean([]))
console.log("Boolean({}):", Boolean({}))
console.log("Boolean('false'):", Boolean("false"))
console.log()

// 3. OPERADORES LÓGICOS
console.log("3. Operadores Lógicos:")
let a = true
let b = false

console.log("a =", a, "b =", b)
console.log("a && b (AND)", a && b) // false
console.log("a || b (OR)", a || b) // true
console.log("!a (NOT)", !a) // false
console.log("!b (NOT)", !b) // true
console.log()

// 4. OPERADORES DE COMPARAÇÃO
console.log("3. Operadores de Comparação:")
let x = 5
let y = 10
let z = "5"

console.log("x =", x, ", y =", y, ", z =", z)
console.log("x === y:", x === y) // false - igualdade estrita (compara valor e tipo / N faz conversão)
console.log("x == z:", x == z) // true - igualdade com coerção (compara apenas valor / faz conversão)
console.log("x === z:", x === z) // false - tipos diferentes
console.log("x < y:", x < y) // true
console.log("x >= z:", x >= z) // true
console.log()

// 5. MÉTODOS E PROPRIEDADES DO BOOLEAN
let boolPrimitive = false
console.log("boolPrimitive.toString():", boolPrimitive.toString())
console.log("boolPrimitive.valueOf():", boolPrimitive.valueOf())
console.log()

// 6. CONTEXTOS CONDICIONAIS
console.log("6. Contextos Condicionais:")

function checkValue(value) {
    if (value) {
        return `${value} is truthy`
    } else {
        return `${value} is falsy`
    }
}

let testValues = [true, false, 1, 0, "hello", "", null, undefined, [], {}]
testValues.forEach(value => console.log(checkValue(value)))
console.log()

// 7. OPERADOR TERNÁRIO
console.log("7. Operador Ternário:")
let age = 5
let canVote = age >= 18 ? true : false
let status = age >= 18 ? "adult" : "minor"

console.log(`Idade: ${age}`)
console.log(`Pode votar: ${canVote}`)
console.log(`Status: ${status}`)
console.log()

// 9. EXEMPLOS PRÁTICOS
console.log("9. Exemplos Práticos:")

function validateForm(email, password) {
    let isEmailValid = Boolean(email && email.includes("@"))
    let isPasswordValid = Boolean(password && password.length >= 6)
    let isFormValid = isEmailValid && isPasswordValid

    return isFormValid
}


// Exportar funções para testes
module.exports = { checkValue, validateForm }
