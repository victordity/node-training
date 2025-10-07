// src/app.js

const fastify = require('fastify');
const app = fastify();
const MainController = require('./controller/MainController');

app.get('/', MainController.index)

module.exports = app;
