// ========================================
// EXERCÍCIOS - TIPO STRING EM JAVASCRIPT
// ========================================

console.log("=== EXERCÍCIOS SOBRE O TIPO STRING ===\n")

// 1. DECLARAÇÃO E INICIALIZAÇÃO DE STRINGS
console.log("1. Declaração e Inicialização:")
let simpleStr = "Hello World"
let simpleQuotesStr = 'JavaScript'
let templateStr = `Template string`
let emptyStr = ""
let strWithScapes = "Line 1\nLine2\tLine3"
let strWithUnicode = "Olá! 🌟 Emoji: \u2764"; // ❤

console.log("String Simples:", simpleStr, "- Tipo:", typeof simpleStr)
console.log("String aspas simples:", simpleQuotesStr)
console.log("Template string:", templateStr)
console.log("String vazia:", emptyStr)
console.log("String com escapes:", strWithScapes)
console.log("String com Unicode", strWithUnicode)
console.log()

// 2. TEMPLATE STRINGS E INTERPOLAÇÃO
console.log("2. Template strings e Interpolação")
let name = "João"
let age = 25
let salary = 5000.50

// Template string com interpolação
let presentation = `Olá, meu nome é ${name}, tenho ${age} anos e ganho ${salary}.`
console.log("Apresentação:", presentation)
console.log()

// Expressões em template strings
let calculation = `2 + 3 = ${2 + 3}`
console.log("Cálculo:", calculation)
console.log()

// Template strings multilinha
let poem = `
    Roses are red,
    Violets are blue,
    JavaScript is awesome,
    And so are you!
`;
console.log("Poema:", poem);
console.log();

// 3. PROPRIEDADES DA STRING
console.log("3. Propriedades da String:")
let text = "JavaScript"
console.log(`Texto: "${text}"`)
console.log("Lenght:", text.length)
console.log("Primeiro caractere [0]:", text[0])
console.log("Último caractere:", text[text.length -1])
console.log("Caractere no índice 4:", text[4])
console.log()

// 3. MÉTODOS DE BUSCA E VERIFICAÇÃO
console.log("4. Métodos de Busca e Verificação")
let phrase = "JavaScript é uma linguagem de programação"

console.log(`Frase: ${phrase}`)
console.log("indexOf('Script'):", phrase.indexOf('Script'))
console.log("lastIndexOf('a'):", phrase.lastIndexOf('a'))
console.log("includes('linguagem'):", phrase.includes('linguagem'))
console.log("startsWith('Java'):", phrase.startsWith('Java'))
console.log("endsWith('programação'):", phrase.endsWith('programação'))
console.log("search(/linguagem/):", phrase.search(/linguagem/))
console.log()

// 5. MÉTODOS DE EXTRAÇÃO
console.log("5. Métodos de Extração")
let example = "Hello, World!"

console.log(`Exemplo: ${example}`)
console.log("charAt(7):", example.charAt(7));
console.log("chartCodeAt(0):", example.charCodeAt(0))
console.log("slice(0, 5):", example.slice(0, 5));
console.log("slice(-6):", example.slice(-6));
console.log("substring(7, 12):", example.substring(7, 12));
console.log();

// 6. MÉTODOS DE TRANSFORMAÇÃO
console.log("6. Métodos de Transformação:")
let original = "   JavaScript Programming.  "

console.log(`Original: "${original}"`);
console.log("toUpperCase():", original.toUpperCase());
console.log("toLowerCase():", original.toLowerCase());
console.log("trim():", `"${original.trim()}"`);
console.log("trimStart():", `"${original.trimStart()}"`);
console.log("trimEnd():", `"${original.trimEnd()}"`);
console.log("replace('Script', 'SCRIPT'):", original.replace('Script', 'SCRIPT'));
console.log("replaceAll('a', '@'):", original.replaceAll('a', '@'));
console.log();

// 7. MÉTODOS DE DIVISÃO E JUNÇÃO
console.log("7. Métodos de Divisão e Junção:");
let csvData = "João,25,Desenvolvedor,São Paulo";
let words = "JavaScript é incrível";

console.log(`CSV: "${csvData}"`);
console.log("split(','):", csvData.split(','));

console.log(`Palavras: "${words}"`);
console.log("split(' '):", words.split(' '));
console.log("split(''):", words.split('').slice(0, 10)); // Primeiros 10 caracteres

// Array para string
let fruits = ["maçã", "banana", "laranja"];
console.log("Array de frutas:", fruits);
console.log("join(', '):", fruits.join(', '));
console.log("join(' | '):", fruits.join(' | '));
console.log();
