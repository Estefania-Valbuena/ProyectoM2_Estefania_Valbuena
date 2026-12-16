const fs = require('fs');
const path = require('path');
const express = require('express');
const swaggerUi = require('swagger-ui-express');
const yaml = require('js-yaml');
const authorsRoutes = require('./routes/authorsRoutes');
const postsRoutes = require('./routes/postsRoutes');
const errorHandler = require('./middlewares/errorHandler');

const app = express();

app.use(express.json());

const openapiPath = path.join(__dirname, '..', 'docs', 'openapi.yaml');
const openapiContent = fs.readFileSync(openapiPath, 'utf8');
const swaggerDocument = yaml.load(openapiContent);

if (!swaggerDocument || typeof swaggerDocument !== 'object') {
  throw new Error('No se pudo cargar un documento OpenAPI válido desde docs/openapi.yaml');
}

app.use('/api-docs', swaggerUi.serve, swaggerUi.setup(swaggerDocument));

app.get('/health', (req, res) => {
  res.status(200).json({ status: 'ok', service: 'miniblog-api' });
});

app.use('/authors', authorsRoutes);
app.use('/posts', postsRoutes);

app.use((req, res) => {
  res.status(404).json({ error: 'Ruta no encontrada.' });
});

app.use(errorHandler);

module.exports = app;
