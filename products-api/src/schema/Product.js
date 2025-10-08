// schema/product.js
// Schema do Fastify trabalha com o jsonschema // recomend to use ajv with fastify (native support)

const Product = {
    type: 'object',
    required: ['sku', 'name'],
    properties: {
        sku: { type: 'string' },
        name: { type: 'string' },
        inventory: {
            type: 'object',
            properties: {
                quantity: { type: 'number' }
            }
        }
    }
}

/*
{
    sku: '123',
    name: 'My product',
    inventory: {
        quantity: 1
    }
}
*/

module.exports = Product