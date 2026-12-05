import swaggerJsdoc from 'swagger-jsdoc';

const options = {
    definition:{
        openapi: '3.0.3',
        info: {
            title: 'Tenrai Restful API',
            version: '1.0.0',
            description: 'RESTful API for retrieving Anime and Manga data'
        },
        servers: [
            {
                url: 'http://localhost:3000',
                description: 'Local server'
            }
        ],
        tags: [
            {
                name: 'Anime',
                description: 'Endpoints related to Anime data'
            },
            {
                name: 'Manga',
                description: 'Endpoints related to Manga data'
            }
        ]},
    apis: ['./src/routes/*.js']
};
const swaggerSpec = swaggerJsdoc(options);
export default swaggerSpec;