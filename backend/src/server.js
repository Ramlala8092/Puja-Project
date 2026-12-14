import "dotenv/config";
import express from "express";
import cors from "cors";
import helmet from "helmet";
import morgan from "morgan";
import { connectDB } from "./config/db.js";
import routes from "./routes/index.js";
import { errorHandler, notFound } from "./middleware/errorHandler.js";
import { sanitizeRequest } from "./middleware/validate.js";
import { apiLimiter } from "./middleware/rateLimiters.js";

const app = express();
const PORT = Number(process.env.PORT) || 5000;

app.set("trust proxy", 1);
app.disable("x-powered-by");

/* --------------------------------- security -------------------------------- */

app.use(
  helmet({
    crossOriginResourcePolicy: { policy: "cross-origin" },
    contentSecurityPolicy: false, // the API serves JSON only
  }),
);

const allowedOrigins = (process.env.CLIENT_URL || "http://localhost:5173")
  .split(",")
  .map((origin) => origin.trim())
  .filter(Boolean);

app.use(
  cors({
    origin(origin, callback) {
      if (!origin || allowedOrigins.includes(origin)) return callback(null, true);
      return callback(new Error(`Origin ${origin} is not allowed by CORS`));
    },
    credentials: true,
    methods: ["GET", "POST", "PUT", "PATCH", "DELETE", "OPTIONS"],
    allowedHeaders: ["Content-Type", "Authorization"],
  }),
);

app.use(express.json({ limit: "200kb" }));
app.use(express.urlencoded({ extended: true, limit: "200kb" }));
app.use(sanitizeRequest);

if (process.env.NODE_ENV !== "test") {
  app.use(morgan(process.env.NODE_ENV === "production" ? "combined" : "dev"));
}

/* ---------------------------------- routes --------------------------------- */

app.use("/api", apiLimiter, routes);

app.get("/", (req, res) =>
  res.json({
    success: true,
    data: {
      name: "PujaGuide – Your Digital Pandit API",
      version: "1.0.0",
      docs: "/api/health",
    },
  }),
);

app.use(notFound);
app.use(errorHandler);

/* ---------------------------------- start ---------------------------------- */

async function start() {
  try {
    await connectDB();
  } catch (error) {
    console.error("\n[server] Could not connect to MongoDB:", error.message);
    console.error(
      "[server] Start MongoDB (mongod) or set a valid MONGO_URI in backend/.env, then restart.\n",
    );
    process.exit(1);
  }

  const server = app.listen(PORT, () => {
    console.log(`[server] PujaGuide API listening on http://localhost:${PORT}/api`);
    console.log(`[server] CORS allowed origins: ${allowedOrigins.join(", ")}`);
  });

  const shutdown = (signal) => {
    console.log(`\n[server] ${signal} received, shutting down`);
    server.close(() => process.exit(0));
  };

  process.on("SIGINT", () => shutdown("SIGINT"));
  process.on("SIGTERM", () => shutdown("SIGTERM"));
}

start();

export default app;
