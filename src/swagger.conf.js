const swaggerJSDoc = require('swagger-jsdoc');
const swaggerUi = require('swagger-ui-express');

const options = {
  definition: {
    openapi: '3.0.0',
    info: {
      title: 'API Red Social - Documentación',
      version: '1.0.0',
      description: 'Documentación de los endpoints para usuarios, posts y comentarios',
    },
    servers: [
      {
        url: 'http://localhost:3000',
        description: 'Servidor de desarrollo',
      },
    ],
  },
  // Rutas donde leerá los comentarios JSDoc para generar la documentación
  apis: ['./src/routes/*.js'],
};

const swaggerSpec = swaggerJSDoc(options);

const swaggerDocs = (app) => {
  app.use('/redSocial/docs', swaggerUi.serve, swaggerUi.setup(swaggerSpec));
  console.log(`📄 Documentación disponible en http://localhost:3000/redSocial/docs`);
};

module.exports = { swaggerDocs };