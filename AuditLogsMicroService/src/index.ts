import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import "reflect-metadata";
import swaggerUi from "swagger-ui-express";
import swaggerJsdoc from "swagger-jsdoc";
import { AppDataSource } from "./infrastructure/database/data-source";
import auditLogRoutes from "./api/routes/AuditLogRoutes";

dotenv.config();

const app = express();
const PORT = process.env.PORT || 5003;

app.use(cors());
app.use(express.json());

// Swagger Configuration
const swaggerOptions: swaggerJsdoc.Options = {
  definition: {
    openapi: "3.0.0",
    info: {
      title: "AuditLogsMicroservice API",
      version: "1.0.0",
      description: "API for managing audit logs",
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
app.use("/api/audit-logs", auditLogRoutes);

app.get("/health", (req, res) => {
  res.json({ 
    status: "ok", 
    service: "auditlogs-microservice",
    database: AppDataSource.isInitialized ? "connected" : "disconnected" 
  });
});

// Initialize Database and Start Server
const startServer = async () => {
  try {
    await AppDataSource.initialize();
    console.log("AuditLogsMicroservice - Data Source initialized!");
    
    const server = app.listen(PORT, () => {
      console.log(`AuditLogsMicroservice running on port ${PORT}`);
      console.log(`Swagger docs available at http://localhost:${PORT}/api-docs`);
    });

    server.on('error', (err: any) => {
      if (err.code === 'EADDRINUSE') {
        console.error(`Port ${PORT} is already in use`);
      } else {
        console.error('Server error:', err);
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
