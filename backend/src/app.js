import cors from "cors";
import express from "express";
import helmet from "helmet";
import morgan from "morgan";
import swaggerUi from "swagger-ui-express";
import cookieParser from "cookie-parser";
import { requireCsrf } from "./middlewares/csrf.middleware.js";

import { env } from "./config/env.js";
import { openApiSpec } from "./docs/openapi.js";
import routes from "./routes/index.js";
import { errorHandler } from "./middlewares/errorHandler.js";
import { notFoundHandler } from "./middlewares/notFoundHandler.js";

const app = express();

app.use(
  helmet({
    crossOriginResourcePolicy: {
      policy: "cross-origin"
    }
  })
);
app.use(cookieParser());
app.use(cors({ origin: env.corsOrigin, credentials: true }));
app.use(express.json());
app.use("/uploads", express.static("src/uploads"));
app.use(morgan(env.nodeEnv === "production" ? "combined" : "dev"));

app.use("/api/docs", swaggerUi.serve, swaggerUi.setup(openApiSpec));
app.use("/api", requireCsrf, routes);

app.use(notFoundHandler);
app.use(errorHandler);

export default app;
