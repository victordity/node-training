// src/app.js

const fastify = require('fastify');
const app = fastify();
const MainController = require('./controller/MainController');
const ProductControler = require('./controller/ProductController');
const route = require('./route/product')

app.get('/', MainController.index)


app.get('/products/', route.list)
app.get('/products/:sku', ProductControler.bySku)
app.post('/products/', route.create)
app.put('/products/:sku', ProductControler.update)
app.delete('/products/:sku', ProductControler.delete)

module.exports = app;
