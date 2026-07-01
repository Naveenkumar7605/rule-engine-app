const swaggerJsDoc = require('swagger-jsdoc');

const options = {
  definition: {
    openapi: '3.0.0',
    info: {
      title: 'Rule Engine API',
      version: '1.0.0',
      description: 'Dynamic Rule Engine API',
    },
    servers: [
      {
        url: 'http://localhost:5000/api',
      },
    ],
  },
  apis: ['./src/docs/swagger/controllers/*.js', './src/docs/swagger/schemas/*.js'],
};

module.exports = swaggerJsDoc(options);
