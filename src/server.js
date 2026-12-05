import express from "express";

import swaggerUi from "swagger-ui-express";
import swaggerSpec from "./config/swagger.js";

import logger from "./middleware/Logger.js";

import animeRoutes from "./routes/animeRoutes.js";
import mangaRoutes from "./routes/mangaRoutes.js";

import errorHandler from "./middleware/errorHandler.js";
import notFound  from "./middleware/notFound.js";

const app = express();

const PORT = process.env.PORT || 3000;

app.use(express.json());

app.use("/api/anime", animeRoutes);
app.use("/api/manga", mangaRoutes);

app.use("/api-docs", swaggerUi.serve, swaggerUi.setup(swaggerSpec));

app.use(notFound);
app.use(errorHandler);

app.listen(PORT, () => {
    logger.log(`Server is running on port ${PORT}`);
});