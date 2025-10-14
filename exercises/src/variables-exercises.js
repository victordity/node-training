// ========================================
// EXERCÍCIOS - TIPO BOOLEAN EM JAVASCRIPT
// ========================================

console.log("=== EXERCÍCIOS SOBRE O TIPO BOOLEAN ===\n");

// 1. DECLARAÇÃO E INICIALIZAÇÃO DE BOOLEAN
console.log("1. Declaração e Inicialização:");
let isActive = true;
let isCompleted = false;
let hasPermission = Boolean(1); // Conversão explícita
let isEmpty = Boolean(0);

console.log("isActive:", isActive, "- Tipo:", typeof isActive);
console.log("isCompleted:", isCompleted, "- Tipo:", typeof isCompleted);
console.log("hasPermission:", hasPermission); // true
console.log("isEmpty:", isEmpty); // false
console.log();

// 2. CONVERSÕES PARA BOOLEAN (Truthy e Falsy)
console.log("2. Conversões para Boolean:");

// Valores Falsy (que se tornam false)
console.log("Valores Falsy:");
console.log("Boolean(''):", Boolean("")); // false - string vazia
console.log("Boolean(0):", Boolean(0)); // false - zero
console.log("Boolean(-0):", Boolean(-0)); // false - zero negativo
console.log("Boolean(null):", Boolean(null)); // false
console.log("Boolean(undefined):", Boolean(undefined)); // false
console.log("Boolean(NaN):", Boolean(NaN)); // false
console.log("Boolean(false):", Boolean(false)); // false

console.log("\nValores Truthy:");
console.log("Boolean('texto'):", Boolean("texto")); // true
console.log("Boolean(1):", Boolean(1)); // true
console.log("Boolean(-1):", Boolean(-1)); // true
console.log("Boolean([]):", Boolean([])); // true - array vazio
console.log("Boolean({}):", Boolean({})); // true - objeto vazio
console.log("Boolean('false'):", Boolean("false")); // true - string não vazia
console.log();

// 3. OPERADORES LÓGICOS
console.log("3. Operadores Lógicos:");
let a = true;
let b = false;

console.log("a =", a, ", b =", b);
console.log("a && b (AND):", a && b); // false
console.log("a || b (OR):", a || b); // true
console.log("!a (NOT):", !a); // false
console.log("!b (NOT):", !b); // true
console.log("!!a (dupla negação):", !!a); // true - converte para boolean
console.log();

// 4. OPERADORES DE COMPARAÇÃO
console.log("4. Operadores de Comparação:");
let num1 = 5;
let num2 = 10;
let str1 = "5";

console.log("num1 =", num1, ", num2 =", num2, ", str1 =", str1);
console.log("num1 === num2:", num1 === num2); // false - igualdade estrita
console.log("num1 == str1:", num1 == str1); // true - igualdade com coerção
console.log("num1 === str1:", num1 === str1); // false - tipos diferentes
console.log("num1 < num2:", num1 < num2); // true
console.log("num1 >= str1:", num1 >= str1); // true
console.log();

// 5. MÉTODOS E PROPRIEDADES DO BOOLEAN
console.log("5. Métodos e Propriedades do Boolean:");

// Construtor Boolean
let boolObj = new Boolean(false);
let boolPrimitive = false;

console.log("Boolean object:", boolObj); // [Boolean: false]
console.log("Boolean primitive:", boolPrimitive); // false
console.log("typeof boolObj:", typeof boolObj); // object
console.log("typeof boolPrimitive:", typeof boolPrimitive); // boolean

// toString() - converte boolean para string
console.log("true.toString():", true.toString()); // "true"
console.log("false.toString():", false.toString()); // "false"
console.log("boolObj.toString():", boolObj.toString()); // "false"

// valueOf() - retorna o valor primitivo
console.log("boolObj.valueOf():", boolObj.valueOf()); // false
console.log();

// 6. CONTEXTOS CONDICIONAIS
console.log("6. Contextos Condicionais:");

let testValues = [true, false, 1, 0, "hello", "", null, undefined, [], {}];
testValues.forEach(value => console.log(checkValue(value)));
console.log();

// 7. OPERADOR TERNÁRIO
console.log("7. Operador Ternário:");
let age = 18;
let canVote = age >= 18 ? true : false;
let status = age >= 18 ? "adulto" : "menor";

console.log(`Idade: ${age}`);
console.log(`Pode votar: ${canVote}`);
console.log(`Status: ${status}`);
console.log();

// 8. SHORT-CIRCUIT EVALUATION
console.log("8. Short-Circuit Evaluation:");

let user = null;
let defaultName = "Usuário Anônimo";

// OR (||) - retorna o primeiro valor truthy
let username = user || defaultName;
console.log("Username:", username); // "Usuário Anônimo"

// AND (&&) - retorna o último valor se todos forem truthy
let isLoggedIn = true;
let hasProfile = true;
let canAccess = isLoggedIn && hasProfile && "Acesso liberado";
console.log("Can access:", canAccess); // "Acesso liberado"

// Nullish coalescing (??) - apenas para null/undefined
let config = null;
let defaultConfig = { theme: "dark" };
let finalConfig = config ?? defaultConfig;
console.log("Final config:", finalConfig);
console.log();

// 9. EXEMPLOS PRÁTICOS
console.log("9. Exemplos Práticos:");

// Validação de formulário
function validateForm(email, password) {
    let isEmailValid = Boolean(email && email.includes("@"));
    let isPasswordValid = Boolean(password && password.length >= 6);
    let isFormValid = isEmailValid && isPasswordValid;
    
    console.log(`Email válido: ${isEmailValid}`);
    console.log(`Senha válida: ${isPasswordValid}`);
    console.log(`Formulário válido: ${isFormValid}`);
    
    return isFormValid;
}

// Função utilitária para verificar se um valor é truthy/falsy
function checkValue(value) {
    if (value) {
        return `${value} é truthy`;
    } else {
        return `${value} é falsy`;
    }
}

// Função para testar conversões Boolean
function testBooleanConversion(value) {
    return {
        original: value,
        type: typeof value,
        boolean: Boolean(value),
        doubleNegation: !!value
    };
}

// Se executado diretamente, roda os exemplos
if (require.main === module) {
    validateForm("user@email.com", "123456");
    console.log();
}

// Toggle de estado
let isVisible = false;
console.log("Estado inicial:", isVisible);

function toggle() {
    isVisible = !isVisible;
    console.log("Estado após toggle:", isVisible);
}

toggle(); // true
toggle(); // false
console.log();

// 10. ARMADILHAS COMUNS
console.log("10. Armadilhas Comuns:");

console.log("'false' == false:", "false" == false); // false - string vs boolean
console.log("'0' == false:", "0" == false); // true - coerção de tipo
console.log("[] == false:", [] == false); // true - array vazio vira ""
console.log("{} == false:", {} == false); // false - objeto não pode ser coercionado
console.log("Boolean('0'):", Boolean("0")); // true - string não vazia é truthy
console.log("Boolean(' '):", Boolean(" ")); // true - espaço não é string vazia
console.log();

console.log("=== FIM DOS EXERCÍCIOS BOOLEAN ===");
console.log();

// ========================================
// EXERCÍCIOS - TIPO NUMBER EM JAVASCRIPT
// ========================================

console.log("=== EXERCÍCIOS SOBRE O TIPO NUMBER ===\n");

// 1. DECLARAÇÃO E INICIALIZAÇÃO DE NUMBERS
console.log("1. Declaração e Inicialização:");
let inteiro = 42;
let decimal = 3.14159;
let negativo = -17;
let zero = 0;
let exponencial = 1.5e3; // 1500
let octal = 0o777; // 511 em decimal
let hexadecimal = 0xFF; // 255 em decimal
let binario = 0b1010; // 10 em decimal

console.log("Inteiro:", inteiro, "- Tipo:", typeof inteiro);
console.log("Decimal:", decimal, "- Tipo:", typeof decimal);
console.log("Negativo:", negativo);
console.log("Zero:", zero);
console.log("Exponencial (1.5e3):", exponencial);
console.log("Octal (0o777):", octal);
console.log("Hexadecimal (0xFF):", hexadecimal);
console.log("Binário (0b1010):", binario);
console.log();

// 2. VALORES ESPECIAIS
console.log("2. Valores Especiais:");
console.log("Number.MAX_VALUE:", Number.MAX_VALUE);
console.log("Number.MIN_VALUE:", Number.MIN_VALUE);
console.log("Number.MAX_SAFE_INTEGER:", Number.MAX_SAFE_INTEGER);
console.log("Number.MIN_SAFE_INTEGER:", Number.MIN_SAFE_INTEGER);
console.log("Number.POSITIVE_INFINITY:", Number.POSITIVE_INFINITY);
console.log("Number.NEGATIVE_INFINITY:", Number.NEGATIVE_INFINITY);
console.log("Number.NaN:", Number.NaN);
console.log("Number.EPSILON:", Number.EPSILON);
console.log();

// 3. VERIFICAÇÕES DE TIPO
console.log("3. Verificações de Tipo:");
let valores = [42, 3.14, NaN, Infinity, "123", true, null, undefined];

valores.forEach(valor => {
    console.log(`${valor}:`);
    console.log(`  Number.isInteger(${valor}): ${Number.isInteger(valor)}`);
    console.log(`  Number.isFinite(${valor}): ${Number.isFinite(valor)}`);
    console.log(`  Number.isNaN(${valor}): ${Number.isNaN(valor)}`);
    console.log(`  Number.isSafeInteger(${valor}): ${Number.isSafeInteger(valor)}`);
    console.log();
});

// 4. MÉTODOS DE CONVERSÃO
console.log("4. Métodos de Conversão:");
let numero = 123.456789;

console.log("Número original:", numero);
console.log("toString():", numero.toString());
console.log("toString(2) (binário):", numero.toString(2));
console.log("toString(16) (hex):", numero.toString(16));
console.log("toFixed(2):", numero.toFixed(2));
console.log("toPrecision(5):", numero.toPrecision(5));
console.log("toExponential(2):", numero.toExponential(2));
console.log("valueOf():", numero.valueOf());
console.log();

// 5. MÉTODOS ESTÁTICOS DO NUMBER
console.log("5. Métodos Estáticos do Number:");
console.log("Number.parseInt('123.45'):", Number.parseInt('123.45'));
console.log("Number.parseInt('123abc'):", Number.parseInt('123abc'));
console.log("Number.parseInt('1010', 2):", Number.parseInt('1010', 2)); // binário
console.log("Number.parseInt('FF', 16):", Number.parseInt('FF', 16)); // hex
console.log("Number.parseFloat('123.45abc'):", Number.parseFloat('123.45abc'));
console.log("Number('123.45'):", Number('123.45'));
console.log("Number('abc'):", Number('abc')); // NaN
console.log();

// 6. OPERAÇÕES MATEMÁTICAS
console.log("6. Operações Matemáticas:");
let num_a = 10;
let num_b = 3;

console.log(`num_a = ${num_a}, num_b = ${num_b}`);
console.log("Adição (num_a + num_b):", num_a + num_b);
console.log("Subtração (num_a - num_b):", num_a - num_b);
console.log("Multiplicação (num_a * num_b):", num_a * num_b);
console.log("Divisão (num_a / num_b):", num_a / num_b);
console.log("Módulo (num_a % num_b):", num_a % num_b);
console.log("Exponenciação (num_a ** num_b):", num_a ** num_b);
console.log("Incremento (++num_a):", ++num_a);
console.log("Decremento (--num_b):", --num_b);
console.log();

// 7. OBJETO MATH
console.log("7. Objeto Math:");
let x = -4.7;
let y = 9.2;

console.log(`x = ${x}, y = ${y}`);
console.log("Math.abs(x):", Math.abs(x));
console.log("Math.ceil(x):", Math.ceil(x));
console.log("Math.floor(x):", Math.floor(x));
console.log("Math.round(x):", Math.round(x));
console.log("Math.trunc(x):", Math.trunc(x));
console.log("Math.sign(x):", Math.sign(x));
console.log("Math.max(x, y):", Math.max(x, y));
console.log("Math.min(x, y):", Math.min(x, y));
console.log("Math.pow(2, 3):", Math.pow(2, 3));
console.log("Math.sqrt(16):", Math.sqrt(16));
console.log("Math.cbrt(27):", Math.cbrt(27));
console.log("Math.random():", Math.random());
console.log();

// 8. CONSTANTES MATEMÁTICAS
console.log("8. Constantes Matemáticas:");
console.log("Math.PI:", Math.PI);
console.log("Math.E:", Math.E);
console.log("Math.LN2:", Math.LN2);
console.log("Math.LN10:", Math.LN10);
console.log("Math.LOG2E:", Math.LOG2E);
console.log("Math.LOG10E:", Math.LOG10E);
console.log("Math.SQRT1_2:", Math.SQRT1_2);
console.log("Math.SQRT2:", Math.SQRT2);
console.log();

// 9. FUNÇÕES TRIGONOMÉTRICAS
console.log("9. Funções Trigonométricas:");
let angulo = Math.PI / 4; // 45 graus em radianos

console.log(`Ângulo: ${angulo} radianos (45°)`);
console.log("Math.sin(angulo):", Math.sin(angulo));
console.log("Math.cos(angulo):", Math.cos(angulo));
console.log("Math.tan(angulo):", Math.tan(angulo));
console.log("Math.asin(0.5):", Math.asin(0.5));
console.log("Math.acos(0.5):", Math.acos(0.5));
console.log("Math.atan(1):", Math.atan(1));
console.log("Math.atan2(1, 1):", Math.atan2(1, 1));
console.log();

// 10. EXEMPLOS PRÁTICOS
console.log("10. Exemplos Práticos:");

// Função para calcular área do círculo
function calcularAreaCirculo(raio) {
    if (!Number.isFinite(raio) || raio < 0) {
        return "Raio inválido";
    }
    return Math.PI * Math.pow(raio, 2);
}

// Função para gerar número aleatório entre min e max
function numeroAleatorio(min, max) {
    return Math.floor(Math.random() * (max - min + 1)) + min;
}

// Função para calcular porcentagem
function calcularPorcentagem(valor, total) {
    if (total === 0) return 0;
    return Number(((valor / total) * 100).toFixed(2));
}

// Função para formatar moeda
function formatarMoeda(valor) {
    return new Intl.NumberFormat('pt-BR', {
        style: 'currency',
        currency: 'BRL'
    }).format(valor);
}

// Função para validar se é um número
function isNumeroValido(valor) {
    return typeof valor === 'number' && Number.isFinite(valor);
}

console.log("Área do círculo (raio 5):", calcularAreaCirculo(5));
console.log("Número aleatório (1-10):", numeroAleatorio(1, 10));
console.log("Porcentagem (25 de 100):", calcularPorcentagem(25, 100) + "%");
console.log("Formatar moeda (1234.56):", formatarMoeda(1234.56));
console.log("É número válido (42):", isNumeroValido(42));
console.log("É número válido (NaN):", isNumeroValido(NaN));
console.log();

// 11. PRECISÃO E PROBLEMAS COM PONTO FLUTUANTE
console.log("11. Precisão e Problemas com Ponto Flutuante:");
console.log("0.1 + 0.2 =", 0.1 + 0.2);
console.log("0.1 + 0.2 === 0.3:", 0.1 + 0.2 === 0.3);

// Solução para problemas de precisão
function somaSegura(a, b, decimais = 10) {
    return Number((a + b).toFixed(decimais));
}

console.log("Soma segura (0.1 + 0.2):", somaSegura(0.1, 0.2));
console.log("Usando Number.EPSILON:");
console.log("Math.abs((0.1 + 0.2) - 0.3) < Number.EPSILON:", 
           Math.abs((0.1 + 0.2) - 0.3) < Number.EPSILON);
console.log();

// 12. CONVERSÕES E COERÇÃO
console.log("12. Conversões e Coerção:");
let valores2 = ["123", "123.45", "123abc", "abc", true, false, null, undefined, [], {}];

valores2.forEach(valor => {
    console.log(`Valor: ${valor} (${typeof valor})`);
    console.log(`  Number(${valor}): ${Number(valor)}`);
    console.log(`  +${valor}: ${+valor}`);
    console.log(`  ~~${valor}: ${~~valor}`); // Duplo til (converte para int)
    console.log();
});

console.log("=== FIM DOS EXERCÍCIOS NUMBER ===");
console.log();

// ========================================
// EXERCÍCIOS - TIPO STRING EM JAVASCRIPT
// ========================================

console.log("=== EXERCÍCIOS SOBRE O TIPO STRING ===\n");

// 1. DECLARAÇÃO E INICIALIZAÇÃO DE STRINGS
console.log("1. Declaração e Inicialização:");
let stringSimples = "Hello World";
let stringAspasSimples = 'JavaScript';
let stringTemplate = `Template String`;
let stringVazia = "";
let stringComEscapes = "Linha 1\nLinha 2\tTabulação";
let stringComUnicode = "Olá! 🌟 Emoji: \u2764"; // ❤

console.log("String simples:", stringSimples, "- Tipo:", typeof stringSimples);
console.log("String aspas simples:", stringAspasSimples);
console.log("Template string:", stringTemplate);
console.log("String vazia:", stringVazia, "- Length:", stringVazia.length);
console.log("String com escapes:");
console.log(stringComEscapes);
console.log("String com Unicode:", stringComUnicode);
console.log();

// 2. TEMPLATE STRINGS E INTERPOLAÇÃO
console.log("2. Template Strings e Interpolação:");
let nome = "João";
let idade = 25;
let salario = 5000.50;

// Template string com interpolação
let apresentacao = `Olá, meu nome é ${nome}, tenho ${idade} anos e ganho ${formatarMoeda(salario)}.`;
console.log("Apresentação:", apresentacao);

// Expressões em template strings
let calculo = `2 + 3 = ${2 + 3}`;
console.log("Cálculo:", calculo);

// Template strings multilinha
let poema = `
    Roses are red,
    Violets are blue,
    JavaScript is awesome,
    And so are you!
`;
console.log("Poema:", poema);
console.log();

// 3. PROPRIEDADES DA STRING
console.log("3. Propriedades da String:");
let texto = "JavaScript";
console.log(`Texto: "${texto}"`);
console.log("Length:", texto.length);
console.log("Primeiro caractere [0]:", texto[0]);
console.log("Último caractere [length-1]:", texto[texto.length - 1]);
console.log("Caractere no índice 4:", texto[4]);
console.log();

// 4. MÉTODOS DE BUSCA E VERIFICAÇÃO
console.log("4. Métodos de Busca e Verificação:");
let frase = "JavaScript é uma linguagem de programação";

console.log(`Frase: "${frase}"`);
console.log("indexOf('Script'):", frase.indexOf('Script'));
console.log("lastIndexOf('a'):", frase.lastIndexOf('a'));
console.log("includes('linguagem'):", frase.includes('linguagem'));
console.log("startsWith('Java'):", frase.startsWith('Java'));
console.log("endsWith('programação'):", frase.endsWith('programação'));
console.log("search(/linguagem/):", frase.search(/linguagem/));
console.log();

// 5. MÉTODOS DE EXTRAÇÃO
console.log("5. Métodos de Extração:");
let exemplo = "Hello, World!";

console.log(`Exemplo: "${exemplo}"`);
console.log("charAt(7):", exemplo.charAt(7));
console.log("charCodeAt(0):", exemplo.charCodeAt(0));
console.log("slice(0, 5):", exemplo.slice(0, 5));
console.log("slice(-6):", exemplo.slice(-6));
console.log("substring(7, 12):", exemplo.substring(7, 12));
console.log("substr(7, 5):", exemplo.substr(7, 5)); // Deprecated
console.log();

// 6. MÉTODOS DE TRANSFORMAÇÃO
console.log("6. Métodos de Transformação:");
let original = "  JavaScript Programming  ";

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
let palavras = "JavaScript é incrível";

console.log(`CSV: "${csvData}"`);
console.log("split(','):", csvData.split(','));

console.log(`Palavras: "${palavras}"`);
console.log("split(' '):", palavras.split(' '));
console.log("split(''):", palavras.split('').slice(0, 10)); // Primeiros 10 caracteres

// Array para string
let frutas = ["maçã", "banana", "laranja"];
console.log("Array de frutas:", frutas);
console.log("join(', '):", frutas.join(', '));
console.log("join(' | '):", frutas.join(' | '));
console.log();

// 8. MÉTODOS DE REPETIÇÃO E PREENCHIMENTO
console.log("8. Métodos de Repetição e Preenchimento:");
let base = "Ha";
let numero = "42";

console.log(`Base: "${base}"`);
console.log("repeat(3):", base.repeat(3));

console.log(`Número: "${numero}"`);
console.log("padStart(5, '0'):", numero.padStart(5, '0'));
console.log("padEnd(5, '0'):", numero.padEnd(5, '0'));
console.log("padStart(10, '* '):", numero.padStart(10, '* '));
console.log();

// 9. EXPRESSÕES REGULARES COM STRINGS
console.log("9. Expressões Regulares com Strings:");
let textoRegex = "Meu email é joao@email.com e meu telefone é (11) 99999-9999";

console.log(`Texto: "${textoRegex}"`);
console.log("match(/\\d+/g) (números):", textoRegex.match(/\d+/g));
console.log("match(/\\w+@\\w+\\.\\w+/) (email):", textoRegex.match(/\w+@\w+\.\w+/));
console.log("replace(/\\d/g, 'X') (mascarar números):", textoRegex.replace(/\d/g, 'X'));
console.log();

// 10. COMPARAÇÃO DE STRINGS
console.log("10. Comparação de Strings:");
let str1 = "apple";
let str2 = "banana";
let str3 = "Apple";

console.log(`str1: "${str1}", str2: "${str2}", str3: "${str3}"`);
console.log("str1 === str2:", str1 === str2);
console.log("str1 < str2 (lexicográfico):", str1 < str2);
console.log("str1 === str3:", str1 === str3);
console.log("str1.toLowerCase() === str3.toLowerCase():", str1.toLowerCase() === str3.toLowerCase());
console.log("localeCompare:");
console.log("  str1.localeCompare(str2):", str1.localeCompare(str2));
console.log("  str2.localeCompare(str1):", str2.localeCompare(str1));
console.log();

// 11. MÉTODOS MODERNOS (ES2017+)
console.log("11. Métodos Modernos:");
let textoModerno = "JavaScript 2024";

console.log(`Texto: "${textoModerno}"`);
console.log("at(0) (primeiro char):", textoModerno.at(0));
console.log("at(-1) (último char):", textoModerno.at(-1));
console.log("at(-4):", textoModerno.at(-4));

// String.raw para strings literais
let caminhoWindows = String.raw`C:\Users\João\Documents\arquivo.txt`;
console.log("String.raw (caminho Windows):", caminhoWindows);
console.log();

// 12. FUNÇÕES UTILITÁRIAS PARA STRINGS
console.log("12. Funções Utilitárias:");

// Capitalizar primeira letra
function capitalize(str) {
    return str.charAt(0).toUpperCase() + str.slice(1).toLowerCase();
}

// Capitalizar cada palavra
function titleCase(str) {
    return str.split(' ')
        .map(palavra => capitalize(palavra))
        .join(' ');
}

// Remover acentos
function removerAcentos(str) {
    return str.normalize('NFD').replace(/[\u0300-\u036f]/g, '');
}

// Truncar string
function truncate(str, maxLength, suffix = '...') {
    if (str.length <= maxLength) return str;
    return str.slice(0, maxLength - suffix.length) + suffix;
}

// Contar palavras
function contarPalavras(str) {
    return str.trim().split(/\s+/).filter(palavra => palavra.length > 0).length;
}

// Reverter string
function reverterString(str) {
    return str.split('').reverse().join('');
}

// Verificar se é palíndromo
function isPalindromo(str) {
    const limpo = str.toLowerCase().replace(/[^a-z0-9]/g, '');
    return limpo === limpo.split('').reverse().join('');
}

// Testando as funções
console.log("capitalize('javaScript'):", capitalize('javaScript'));
console.log("titleCase('hello world javascript'):", titleCase('hello world javascript'));
console.log("removerAcentos('programação'):", removerAcentos('programação'));
console.log("truncate('Esta é uma string muito longa', 20):", truncate('Esta é uma string muito longa', 20));
console.log("contarPalavras('JavaScript é uma linguagem incrível'):", contarPalavras('JavaScript é uma linguagem incrível'));
console.log("reverterString('JavaScript'):", reverterString('JavaScript'));
console.log("isPalindromo('A mãe te ama'):", isPalindromo('A mãe te ama'));
console.log("isPalindromo('Arara'):", isPalindromo('Arara'));
console.log();

// 13. VALIDAÇÕES COM STRINGS
console.log("13. Validações com Strings:");

// Validar email
function validarEmail(email) {
    const regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return regex.test(email);
}

// Validar CPF (formato básico)
function validarFormatoCPF(cpf) {
    const regex = /^\d{3}\.\d{3}\.\d{3}-\d{2}$/;
    return regex.test(cpf);
}

// Validar telefone brasileiro
function validarTelefone(telefone) {
    const regex = /^\(\d{2}\)\s\d{4,5}-\d{4}$/;
    return regex.test(telefone);
}

// Verificar força da senha
function verificarForcaSenha(senha) {
    const criterios = {
        minimo8Chars: senha.length >= 8,
        temMaiuscula: /[A-Z]/.test(senha),
        temMinuscula: /[a-z]/.test(senha),
        temNumero: /\d/.test(senha),
        temEspecial: /[!@#$%^&*(),.?":{}|<>]/.test(senha)
    };
    
    const pontos = Object.values(criterios).filter(Boolean).length;
    
    return {
        criterios,
        pontos,
        nivel: pontos < 3 ? 'Fraca' : pontos < 5 ? 'Média' : 'Forte'
    };
}

console.log("validarEmail('test@email.com'):", validarEmail('test@email.com'));
console.log("validarEmail('email-inválido'):", validarEmail('email-inválido'));
console.log("validarFormatoCPF('123.456.789-10'):", validarFormatoCPF('123.456.789-10'));
console.log("validarTelefone('(11) 99999-9999'):", validarTelefone('(11) 99999-9999'));
console.log("verificarForcaSenha('MinhaSenh@123'):", verificarForcaSenha('MinhaSenh@123'));
console.log();

// 14. PERFORMANCE E OTIMIZAÇÃO
console.log("14. Performance e Otimização:");

// Concatenação vs Template Literals
function testarPerformance() {
    const iterations = 10000;
    let result = '';
    
    // Método 1: Concatenação
    console.time('Concatenação');
    for (let i = 0; i < iterations; i++) {
        result += 'item' + i + ',';
    }
    console.timeEnd('Concatenação');
    
    // Método 2: Array join
    console.time('Array join');
    const arr = [];
    for (let i = 0; i < iterations; i++) {
        arr.push(`item${i}`);
    }
    result = arr.join(',');
    console.timeEnd('Array join');
    
    // Método 3: Template literals
    console.time('Template literals');
    const parts = [];
    for (let i = 0; i < iterations; i++) {
        parts.push(`item${i}`);
    }
    result = parts.join(',');
    console.timeEnd('Template literals');
}

console.log("Teste de performance (concatenação de strings):");
testarPerformance();
console.log();

console.log("=== FIM DOS EXERCÍCIOS STRING ===");
console.log();

// Exportar funções para testes
module.exports = {
    validateForm,
    checkValue,
    testBooleanConversion,
    calcularAreaCirculo,
    numeroAleatorio,
    calcularPorcentagem,
    formatarMoeda,
    isNumeroValido,
    somaSegura
};
