// ========================================
// EXERCÍCIOS - TIPO NUMBER EM JAVASCRIPT
// ========================================
console.log("=== EXERCÍCIOS SOBRE NUMBER ===")

// 1. DECLARAÇÃO E INICIALIZAÇÃO DE NUMBERS
console.log("1. Declaraçào e Inicialização:")
let integer = 42
let decimal = 3.14159
let negative = -17
let zero = 0
let exponential = 1.5e3 // 1500
let octal = 0o777 // 511 em decimal
let hexadecimal = 0xFF // 255 em decimal
let binary = 0b1010 // 10 em decimal

console.log("Inteiro:", integer, "- Tipo:", typeof integer)
console.log("Decimal:", decimal, "- Tipo:", typeof decimal)
console.log("Negative:", negative)
console.log("Exponencial (1.5e3):", exponential)
console.log("Octal (0o777):", octal)
console.log("Hexadecimal (0xFF):", hexadecimal)
console.log("Binário (0b1010):", binary)
console.log()

// 2. VALORES ESPECIAIS
console.log("2. Valores Especiais:")
console.log("Number.MAX_VALUE:", Number.MAX_VALUE)
console.log("Number.MIN_VALUE:", Number.MIN_VALUE)
console.log("Number.MAX_SAFE_INTEGER:", Number.MAX_SAFE_INTEGER)
console.log("Number.MIN_SAFE_INTEGER:", Number.MIN_SAFE_INTEGER)
console.log("Number.POSITIVE_INFINITY:", Number.POSITIVE_INFINITY)
console.log("Number.NEGATIVE_INFINITY:", Number.NEGATIVE_INFINITY)
console.log("Number.NaN:", Number.NaN)
console.log("Number.EPSILON:", Number.EPSILON)
console.log()

// 3. VERIFICAÇÕES DE TIPO
console.log("3. Verificações de Tipo:")
let values = [42, 3.14, NaN, Infinity, "123", true, null, undefined]

values.forEach(value => {
    console.log(`${value}`)
    console.log(` Number.isInteger(${value}): ${Number.isInteger(value)}`)
    console.log(` Number.isFinite(${value}): ${Number.isFinite(value)}`)
    console.log(` Number.isNaN(${value}): ${Number.isNaN(value)}`)
    console.log(` Number.isSafeInteger(${value}): ${Number.isSafeInteger(value)}`)
    console.log()
})

// 4. MÉTODOS DE CONVERSÃO
console.log("4. Métodos de conversão:")
let number = 123.456789

console.log("Número original:", number)
console.log("toString():", number.toString())
console.log("toFixed(2):", number.toFixed(2))
console.log("toPrecision(5):", number.toPrecision(5))
console.log("toExponential(2):", number.toExponential(2))
console.log("valueOf():", number.valueOf())
console.log()

// 5. MÉTODOS ESTÁTICOS DO NUMBER
console.log("5. Métodos Estáticos do Number:")
console.log("Number.parseInt('123.45')", Number.parseInt('123.45'))
console.log("Number.parseFloat('123.45abc')", Number.parseFloat('123.45abc'))
console.log()

// 6. OPERAÇÕES MATEMÁTICAS
console.log("6. Operações Matemáticas")
let num_a = 10
let num_b = 3

console.log(`num_a = ${num_a}, num_b = ${num_b}`);
console.log("Adição (num_a + num_b):", num_a + num_b);
console.log("Subtração (num_a - num_b):", num_a - num_b);
console.log("Multiplicação (num_a * num_b):", num_a * num_b);
console.log("Divisão (num_a / num_b):", (num_a / num_b).toFixed(2));
console.log("Módulo (num_a % num_b):", num_a % num_b);
console.log("Exponenciação (num_a ** num_b):", num_a ** num_b);
console.log("Incremento (++num_a):", ++num_a);
console.log("Decremento (--num_b):", --num_b);
console.log();

// 7. OBJETO MATH
console.log("7. Objeto Math:")
let x = -4.7
let y = 9.2

console.log(`x = ${x}, y = ${y}`)
console.log("Math.abs(x):", Math.abs(x))
console.log("Math.ceil(x):", Math.ceil(x)) // Arredonda o número para cima (até o próximo inteiro)
console.log("Math.floor(x):", Math.floor(x)) // Arredonda o número para baixo (até o próximo inteiro)
console.log("Math.round(x):", Math.round(x)) // Arredonda o número para o inteiro mais próximo
console.log("Math.trunc(x):", Math.trunc(x))
console.log("Math.sign(x):", Math.sign(x));
console.log("Math.max(x, y):", Math.max(x, y));
console.log("Math.min(x, y):", Math.min(x, y));
console.log("Math.pow(2, 3):", Math.pow(2, 3));
console.log("Math.sqrt(16):", Math.sqrt(16));
console.log("Math.cbrt(27):", Math.cbrt(27));
console.log("Math.random():", Math.random());
console.log();

// 8. CONVERSÕES E COERÇÃO
console.log("12. Conversões e Coerção:");
let values2 = ["123", "123.45", "123abc", "abc", true, false, null, undefined, [], {}];

values2.forEach(value => {
    console.log(`Valor: ${value} (${typeof value})`);
    console.log(`  Number(${value}): ${Number(value)}`);
    console.log(`  +${value}: ${+value}`);
    console.log(`  ~~${value}: ${~~value}`); // Duplo til (converte para int)
    console.log();
});

// 9. EXEMPLOS PRÁTICOS
function calculeCircleArea(r) {
    return Math.PI * r ** 2
}

function calculatePercentage(value, total) {
    const percentage = (value * 100) / total
    return percentage
}

function formatCurrency(value) {
    const result =  new Intl.NumberFormat('pt-BR', {
        style: "currency",
        currency: "BRL"
    })
    return result.format(value)
}

function checkValidNumber(value) {
    return typeof value === "number" && Number.isFinite(value)
}

module.exports = { calculeCircleArea, calculatePercentage, formatCurrency, checkValidNumber, convertToNumber}