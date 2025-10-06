# Documentación del Proyecto WS Gateway

## 1. Resumen del Proyecto

### Descripción General

Este proyecto implementa una pasarela de WebSocket (WS Gateway) en Node.js/TypeScript para manejar comunicaciones en tiempo real usando WebSocket y Redis como sistema de publicación/suscripción (pub/sub). El WS Gateway facilita la gestión de conexiones WebSocket, suscripciones de clientes, envío de mensajes, y la integración con un sistema de broker de mensajes basado en Redis.

Funcionalidades principales:

- Conexión y gestión de clientes WebSocket con metadatos asociados (userAgent, plataforma, etc.).
- Publicación y suscripción a mensajes a través de Redis Pub/Sub.
- Enrutamiento de mensajes WebSocket y manejo de eventos y acciones personalizadas.
- Sistema de validación y respuesta HTTP estructurado para API RESTful.
- Soporte para internacionalización (i18n) con carga y gestión de traducciones.
- Manejo centralizado de errores y logs.

### Tecnologías y Lenguajes

- **Lenguaje:** TypeScript
- **Ejecutable:** Node.js (versión base: 22.0.0)
- **Frameworks y Librerías:**
  - Express (API REST)
  - ws (WebSocket)
  - Redis (como broker de mensajes)
  - Ajv (validación JSON Schema)
  - Jest (testing)
  - Morgan (logging HTTP)
  - CORS (cross-origin resource sharing)
  - nodemon, eslint, typedoc, ts-node (herramientas de desarrollo)
- **Otros:**
  - HTTPS server con certificados SSL
  - Docker & Docker-Compose para contenedorización
