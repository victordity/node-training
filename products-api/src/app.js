// src/app.js

const fastify = require('fastify');
const app = fastify()

app.get('/', (request, reply) => {
    reply.send('Hello World!')
})

module.exports = app;
