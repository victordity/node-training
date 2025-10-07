// src/app.js

const fastify = require('fastify');
const app = fastify();
const MainController = require('./controller/MainController');
const ProductControler = require('./controller/ProductController');

app.get('/', MainController.index)


app.get('/products/', ProductControler.list)
app.get('/products/:sku', ProductControler.bySku)
app.post('/products/', ProductControler.create)
app.put('/products/:sku', ProductControler.update)
app.delete('/products/:sku', ProductControler.delete)

module.exports = app;
