const express = require('express');
const pinoHttp = require('pino-http');
const logger = require('./logger');

const {
  client,
  httpRequestsTotal,
  httpErrorsTotal,
  httpRequestDuration
} = require('./metrics');

const app = express();

app.use(express.json());

// Middleware de logging HTTP
app.use(pinoHttp({ logger }));

/**
 * Endpoint principal
 */
app.post('/orders', async (req, res) => {
  const end = httpRequestDuration.startTimer();
  httpRequestsTotal.inc();

  try {
    const { product } = req.body;

    if (!product) {
      throw new Error('Product is required');
    }

    // Simula procesamiento
    await new Promise(resolve => setTimeout(resolve, 200));

    res.status(201).json({ message: 'Order created' });

  } catch (error) {
    httpErrorsTotal.inc();
    res.status(400).json({ error: error.message });
  } finally {
    end();
  }
});

/**
 * Endpoint de métricas
 */
app.get('/metrics', async (req, res) => {
  res.set('Content-Type', client.register.contentType);
  res.end(await client.register.metrics());
});

const PORT = 4000;

app.listen(PORT, () => {
  logger.info(`Server running on port ${PORT}`);
});