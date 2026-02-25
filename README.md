# PoC - Observabilidad Básica con Node.js

## 📌 Descripción

Este proyecto consiste en una Prueba de Concepto (PoC) que implementa observabilidad básica en una aplicación Node.js utilizando:

- Logs estructurados
- Métricas personalizadas
- Métricas de infraestructura del runtime
- Exposición de métricas en formato compatible con Prometheus

El objetivo es demostrar cómo aplicar el concepto de observabilidad en una API real, permitiendo medir comportamiento, rendimiento y errores del sistema.

---

## 🎯 Problema que se intenta resolver

En los sistemas modernos es fundamental entender qué está ocurriendo dentro de una aplicación en ejecución.

Sin mecanismos de observabilidad:

- Es difícil detectar errores.
- No se pueden medir tiempos de respuesta.
- No se tiene visibilidad del uso de recursos.
- El sistema se vuelve una "caja negra".

Esta PoC implementa logging estructurado y métricas para proporcionar visibilidad tanto funcional como técnica del sistema.

---

## 🏗 Arquitectura de la solución

Cliente HTTP  
↓  
API REST (Express)  
• Logging estructurado (Pino)  
• Métricas de negocio (requests, errores, duración)  
• Métricas del runtime (CPU, memoria, event loop)  
↓  
Endpoint `/metrics` para exposición de métricas  

---

## 🛠 Tecnologías utilizadas

- Node.js
- Express
- Pino (logs estructurados en formato JSON)
- prom-client (generación de métricas en formato Prometheus)

---

## 🚀 Cómo ejecutar el proyecto

1. Instalar dependencias:

npm install

2. Ejecutar el servidor:

node src/index.js

3. El servidor se ejecuta en:

http://localhost:4000


## 🧪 Flujo funcional implementado

La aplicación expone una API REST simple que permite crear órdenes y recolectar métricas sobre su uso.

### 1️⃣ Crear una orden ejemplo

Endpoint:

POST /orders
Body (JSON):

{
  "product": "Laptop"
}

✔ Respuesta exitosa (201)
{
  "message": "Order created"
}

En este flujo:

Se incrementa el contador de requests.
Se mide la duración de la request.
Se registra un log estructurado en formato JSON.

❌ Respuesta con error (400)

Si el campo product no está presente:
{
  "error": "Product is required"
}
En este caso:

Se incrementa el contador de errores.
Se registra un log estructurado con el detalle del error.
También se mide la duración de la request.

### 2 Consultar metricas

Endpoint 

GET/metrics

Este endpoint expone las métricas en formato compatible con Prometheus.
Entre las métricas más relevantes se encuentran:

http_requests_total → cantidad total de requests HTTP recibidas.
http_errors_total → cantidad total de errores HTTP.
http_request_duration_seconds → histograma que mide la duración de las requests.

Dependiendo de la configuración, también pueden incluirse métricas del runtime de Node.js, como:

Uso de CPU.
Uso de memoria.
Estado del event loop.
Garbage collection.