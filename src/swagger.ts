export const swaggerDocument = {
    openapi: '3.0.0',
    info: { title: 'Job Tracker API', version: '1.0.0' },
    paths: {
      '/applications': {
        get: { responses: { 200: { description: 'OK' } } },
        post: {
          requestBody: { content: { 'application/json': { schema: { type: 'object' } } } },
          responses: { 201: { description: 'Created' } }
        }
      },
      '/applications/stats': {
        get: { 
          parameters: [{ name: 'status', in: 'query', required: true }],
          responses: { 200: { description: 'OK' } } 
        },
      },
      '/applications/{id}': {
        get: {
          parameters: [{ name: 'id', in: 'path', required: true }],
          responses: { 200: { description: 'OK' } }
        },
        put: {
          parameters: [{ name: 'id', in: 'path', required: true }],
          requestBody: { content: { 'application/json': { schema: { type: 'object' } } } },
          responses: { 200: { description: 'OK' } }
        },
        delete: {
          parameters: [{ name: 'id', in: 'path', required: true }],
          responses: { 200: { description: 'OK' } }
        }
      }
    }
  };
  