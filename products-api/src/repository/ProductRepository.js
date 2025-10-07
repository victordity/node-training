const db = [
    { sku: '123', name: 'Shampoo' },
    { sku: '456', name: 'Condicionador' },
    { sku: '678', name: 'Escova de Cabelo' },
]

const ProductRepository = {
    async list() {
        return db
    },
    async find(sku) {
        return db.find(p => p.sku === sku)
    }

}

module.exports = ProductRepository