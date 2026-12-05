# Implementation 

- Express server `npm install express`
- Routes & controllers 
- Services
- Response handling
- Error handling
- Swagger/ OpenAPI `npm install express swagger-jsdoc swagger-ui-express`
- Security, versioning, API management

### Why Implement the Singleton Pattern?

Currently, `TenraiClient` is instantiated three times: in `Anime`, `Manga`, and `index.js`. Each instance maintains its own `cache`, `requestCount`, and `lastRequestAt`.
![alt text](explaination/image.png)


The Singleton pattern will ensure that only one `TenraiClient` instance exists, allowing all modules to share the same state and cache.

The same pattern will be applied to `Logger` so that all modules share a single logger instance.
![alt text](explaination/image-1.png)
