import swaggerJSDoc from "swagger-jsdoc";
import swaggerUi from "swagger-ui-express";


const options = {
  definition: {
    openapi: "3.0.0",
    info: {
      title: "My Commerce",
      version: "1.0.0",
      description: "API documentation for my backend",
    },
    servers: [
      {
        url: "http://localhost:5000",
      },
    ],
  },
  apis: ["../routes/*.ts"], // where your routes are
};

export const swaggerSpec = swaggerJSDoc(options);
export { swaggerUi };