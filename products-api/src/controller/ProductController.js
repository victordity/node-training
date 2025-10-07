const repository = require('../repository/ProductRepository')

const ProductController = {
    async list(request, reply) {
        const result = await repository.list()
        reply.send({ items: result })
    },
    async bySku(request, reply) {
        const result = await repository.find(request.params.sku)
        reply.send(result)
    },
    create(request, reply) {
        reply.status(201)
        
    },
    update(request, reply) {
        
    },
    delete(request, reply) {
        reply.status(204)
    }
}

module.exports = ProductController