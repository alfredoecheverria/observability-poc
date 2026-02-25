const client = require('prom-client');

// Limpia métricas por si se reinicia la app
client.register.clear();

// Métricas por defecto (CPU, memoria, etc.)
// client.collectDefaultMetrics();

// Counter: cantidad de requests
const httpRequestsTotal = new client.Counter({
  name: 'http_requests_total',
  help: 'Cantidad total de requests HTTP'
});

// Counter: errores
const httpErrorsTotal = new client.Counter({
  name: 'http_errors_total',
  help: 'Cantidad total de errores HTTP'
});

// Histograma: tiempo de respuesta
const httpRequestDuration = new client.Histogram({
  name: 'http_request_duration_seconds',
  help: 'Duración de requests HTTP',
  buckets: [0.1, 0.3, 0.5, 1, 1.5, 2]
});

module.exports = {
  client,
  httpRequestsTotal,
  httpErrorsTotal,
  httpRequestDuration
};