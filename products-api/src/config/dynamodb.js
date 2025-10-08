// config/dynamodb.js

const AWS = require('aws-sdk')
AWS.config.update({
    region: 'sa-east-1',
    endpoint: 'http://localhost:8000'
})
const dynamodb = new AWS.DynamoDB.DocumentClient() // Work with registers
 // Create tables, list tables, etc (another module)

module.exports = {
    dynamodb
}