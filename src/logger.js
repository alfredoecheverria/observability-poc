const pino = require('pino');

const logger = pino({
// nivel mínimo de log
  level: 'info',
// campos que se agregan a todos los logs
  base: {
    service: 'observability-poc'
  }
});

module.exports = logger;