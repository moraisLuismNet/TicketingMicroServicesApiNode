import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import "reflect-metadata";
import swaggerUi from "swagger-ui-express";
import swaggerJsdoc from "swagger-jsdoc";
import { AppDataSource } from "./infrastructure/database/data-source";
import notificationRoutes from "./api/routes/NotificationRoutes";

dotenv.config();

const app = express();
const PORT = process.env.PORT || 5004;

app.use(cors());
app.use(express.json());

// Swagger Configuration
const swaggerOptions: swaggerJsdoc.Options = {
  definition: {
    openapi: "3.0.0",
    info: {
      title: "NotificationsMicroservice API",
      version: "1.0.0",
      description: "API for managing notifications",
    },
    servers: [
      {
        url: `http://localhost:${PORT}`,
      },
    ],
    components: {
      securitySchemes: {
        bearerAuth: {
          type: "http",
          scheme: "bearer",
          bearerFormat: "JWT",
        },
      },
    },
  },
  apis: ["./src/api/routes/*.ts", "./dist/api/routes/*.js"],
};

const swaggerDocs = swaggerJsdoc(swaggerOptions);
app.use("/api-docs", swaggerUi.serve, swaggerUi.setup(swaggerDocs));

// Routes
app.use("/api/notifications", notificationRoutes);

app.get("/health", (req, res) => {
  res.json({ 
    status: "ok", 
    service: "notifications-microservice",
    database: AppDataSource.isInitialized ? "connected" : "disconnected" 
  });
});

// Initialize Database and Start Server
const startServer = async () => {
  try {
    console.log("Starting database initialization...");
    await AppDataSource.initialize();
    console.log("NotificationsMicroservice - Data Source initialized!");
    
    const server = app.listen(PORT, () => {
      console.log(`[PID: ${process.pid}] NotificationsMicroservice running on port ${PORT}`);
      console.log(`[PID: ${process.pid}] Swagger docs available at http://localhost:${PORT}/api-docs`);
    });

    server.on('error', (err: any) => {
      if (err.code === 'EADDRINUSE') {
        console.error(`[PID: ${process.pid}] Port ${PORT} is already in use`);
      } else {
        console.error(`[PID: ${process.pid}] Server error:`, err);
      }
      process.exit(1);
    });

  } catch (err) {
    console.error("Error during Data Source initialization", err);
    process.exit(1);
  }
};

startServer();

process.on('unhandledRejection', (reason, promise) => {
  console.log('Unhandled Rejection at:', promise, 'reason:', reason);
});
