// index.js

const app = require('./src/app')

app.listen({ port: 3000 }, () => {
    console.log('server started on port 3000')
})
