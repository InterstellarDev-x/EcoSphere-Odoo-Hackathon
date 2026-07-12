import express from "express";
import cors from "cors";
import { env } from "./config/env.ts";
import { apiRouter } from "./api-router.ts";
import { requestLoggerMiddleware } from "./middleware/request-logger.middleware.ts";
import { notFoundMiddleware, errorMiddleware } from "./middleware/error.middleware.ts";

export const app = express();

app.use(cors({ origin: env.corsOrigin, credentials: true }));
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(requestLoggerMiddleware);

app.use("/api/v1", apiRouter);

app.use(notFoundMiddleware);
app.use(errorMiddleware);
