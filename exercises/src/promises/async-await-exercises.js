
const fs = require("fs/promises")
// ========================================
// EXERCÍCIOS - ASYNC/AWAIT EM JAVASCRIPT
// ========================================

// const text = `
// Star Wars (Brasil: Guerra nas Estrelas / Porgutal: Gerra das Estrelas)
// é uma franquia do tipe space opera estadunidense criada pelo cineasta George Lucas,
// que conta com uma série de nove filmes de fantasia científica e dois spinn-ofs
// `
// await fs.writeFile("async-await.txt", text)
// const data = await fs.readFile("async-await.txt")
// console.log(data.toString())
// fs.unlink("async-await.txt")

console.log("=== EXERCÍCIOS ASYNC/AWAIT ===\n")

const text = `
Star Wars (Brasil: Guerra nas Estrelas / Portugal: Guerra das Estrelas)
é uma franquia do tipo space opera estadunidense criada pelo cineasta George Lucas,
que conta com uma série de nove filmes de fantasia científica e dois spin-offs
`

// ========================================
// 1. OPERAÇÕES BÁSICAS COM ASYNC/AWAIT
// ========================================
console.log("1. Operações Básicas de Arquivo:")

async function basicFileOperations() {
    try {
        // Escrever arquivo
        await fs.writeFile("async-await.txt", text)
        console.log("✅ Arquivo criado com sucesso!")
        
        // Ler arquivo
        const data = await fs.readFile("async-await.txt", "utf8")
        console.log("📖 Conteúdo do arquivo:")
        console.log(data.trim())
        
        // Apagar arquivo
        await fs.unlink("async-await.txt")
        console.log("🗑️  Arquivo apagado com sucesso!")

        return data.trim()
        
    } catch (error) {
        console.error(`Error: ${error.message}`)
        throw error
    }
}

// ========================================
// 2. SIMULANDO OPERAÇÕES ASSÍNCRONAS
// ========================================
console.log("\n2. Simulação de Operações Assíncronas:")

// Função que simula delay
function delay(ms) {
    return new Promise(resolve => setTimeout(resolve, ms))
}

// Função que simula uma API call
async function fetchUserData(userId) {
    console.log(`🔄 Buscando dados do usuário ${userId}...`)
    await delay(1000) // Simula 1 segundo de delay
    
    // Simula dados diferentes baseados no ID
    const users = {
        1: { name: "Luke Skywalker", role: "Jedi" },
        2: { name: "Darth Vader", role: "Sith Lord" },
        3: { name: "Princess Leia", role: "Rebel Leader" }
    }
    
    if (!users[userId]) {
        throw new Error(`Usuário ${userId} não encontrado`)
    }
    
    return users[userId]
}

async function demonstrateAsyncOperations() {
    try {
        console.log("Iniciando busca sequencial...")
        const startTime = Date.now()
        
        const user1 = await fetchUserData(1)
        const user2 = await fetchUserData(2)
        const user3 = await fetchUserData(3)
        
        const endTime = Date.now()
        console.log("👥 Usuários encontrados:")
        console.log("  -", user1.name, "(" + user1.role + ")")
        console.log("  -", user2.name, "(" + user2.role + ")")
        console.log("  -", user3.name, "(" + user3.role + ")")
        console.log(`⏱️  Tempo sequencial: ${endTime - startTime}ms`)
        
    } catch (error) {
        console.error("❌ Erro:", error.message)
    }
}

// ========================================
// 3. OPERAÇÕES PARALELAS COM Promise.all()
// ========================================
console.log("\n3. Operações Paralelas:")

async function demonstrateParallelOperations() {
    try {
        console.log("Iniciando busca paralela...")
        const startTime = Date.now()
        
        // Executar todas as operações em paralelo
        const [user1, user2, user3] = await Promise.all([
            fetchUserData(1),
            fetchUserData(2),
            fetchUserData(3)
        ])
        
        const endTime = Date.now()
        console.log("👥 Usuários encontrados (paralelo):")
        console.log("  -", user1.name, "(" + user1.role + ")")
        console.log("  -", user2.name, "(" + user2.role + ")")
        console.log("  -", user3.name, "(" + user3.role + ")")
        console.log(`⚡ Tempo paralelo: ${endTime - startTime}ms`)
        
    } catch (error) {
        console.error("❌ Erro:", error.message)
    }
}

// ========================================
// 4. TRATAMENTO DE ERROS AVANÇADO
// ========================================
console.log("\n4. Tratamento de Erros:")

async function demonstrateErrorHandling() {
    // Tentativa com usuário inexistente
    try {
        console.log("Tentando buscar usuário inexistente...")
        await fetchUserData(999)
    } catch (error) {
        console.log("❌ Erro capturado:", error.message)
    }
    
    // Promise.allSettled para lidar com múltiplas operações
    console.log("\nUsando Promise.allSettled:")
    const results = await Promise.allSettled([
        fetchUserData(1),
        fetchUserData(999), // Esta vai falhar
        fetchUserData(2)
    ])
    
    results.forEach((result, index) => {
        if (result.status === 'fulfilled') {
            console.log(`✅ Usuário ${index + 1}: ${result.value.name}`)
        } else {
            console.log(`❌ Usuário ${index + 1}: ${result.reason.message}`)
        }
    })
}

// ========================================
// 5. PADRÕES AVANÇADOS
// ========================================
console.log("\n5. Padrões Avançados:")

// Função geradora async
async function* asyncGenerator() {
    for (let i = 1; i <= 3; i++) {
        await delay(500)
        yield `Resultado ${i}`
    }
}

async function demonstrateAdvancedPatterns() {
    console.log("🔄 Usando async generator:")
    for await (const result of asyncGenerator()) {
        console.log("📤", result)
    }
    
    console.log("\n🔄 Promise.race (primeiro a completar):")
    const fastest = await Promise.race([
        delay(1000).then(() => "Operação lenta"),
        delay(500).then(() => "Operação rápida"),
        delay(2000).then(() => "Operação muito lenta")
    ])
    console.log("🏆 Vencedor:", fastest)
}

// ========================================
// 6. EXEMPLO PRÁTICO - PROCESSAMENTO DE LOTE
// ========================================
console.log("\n6. Processamento de Lote:")

async function processInBatches(items, batchSize, processor) {
    const results = []
    
    for (let i = 0; i < items.length; i += batchSize) {
        const batch = items.slice(i, i + batchSize)
        console.log(`🔄 Processando lote ${Math.floor(i / batchSize) + 1}...`)
        
        const batchResults = await Promise.all(
            batch.map(item => processor(item))
        )
        
        results.push(...batchResults)
        await delay(200) // Pequena pausa entre lotes
    }
    
    return results
}

async function demonstrateBatchProcessing() {
    const userIds = [1, 2, 3, 1, 2, 3, 1, 2] // IDs para processar
    
    const results = await processInBatches(
        userIds,
        3, // Processar 3 por vez
        fetchUserData
    )
    
    console.log(`✅ Processados ${results.length} usuários em lotes`)
}

// ========================================
// 7. TIMEOUT E RETRY PATTERNS
// ========================================
console.log("\n7. Timeout e Retry:")

async function withTimeout(promise, timeoutMs) {
    return Promise.race([
        promise,
        new Promise((_, reject) => 
            setTimeout(() => reject(new Error(`Timeout de ${timeoutMs}ms`)), timeoutMs)
        )
    ])
}

async function retry(fn, maxAttempts = 3, delayMs = 1000) {
    let lastError
    
    for (let attempt = 1; attempt <= maxAttempts; attempt++) {
        try {
            console.log(`🔄 Tentativa ${attempt}/${maxAttempts}`)
            return await fn()
        } catch (error) {
            lastError = error
            if (attempt < maxAttempts) {
                console.log(`⏳ Aguardando ${delayMs}ms antes da próxima tentativa...`)
                await delay(delayMs)
            }
        }
    }
    
    throw lastError
}

async function demonstrateTimeoutAndRetry() {
    try {
        // Simular operação que pode falhar
        const unreliableOperation = async () => {
            if (Math.random() < 0.7) {
                throw new Error("Operação falhou aleatoriamente")
            }
            return "Sucesso!"
        }
        
        const result = await retry(unreliableOperation, 3, 500)
        console.log("✅", result)
        
    } catch (error) {
        console.log("❌ Falhou após várias tentativas:", error.message)
    }
}

module.exports = { basicFileOperations, fetchUserData }