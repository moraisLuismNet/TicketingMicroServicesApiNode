import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import "reflect-metadata";
import swaggerUi from "swagger-ui-express";
import swaggerJsdoc from "swagger-jsdoc";
import { AppDataSource } from "./infrastructure/database/data-source";
import authRoutes from "./api/routes/AuthRoutes";
import userRoutes from "./api/routes/UserRoutes";

dotenv.config();

const app = express();
const PORT = process.env.PORT || 5001;

app.use(cors());
app.use(express.json());

// Swagger Configuration
const swaggerOptions: swaggerJsdoc.Options = {
  definition: {
    openapi: "3.0.0",
    info: {
      title: "UsersMicroservice API",
      version: "1.0.0",
      description: "API for managing users and authentication",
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
app.use("/api/auth", authRoutes);
app.use("/api/users", userRoutes);

app.get("/health", (req, res) => {
  res.json({ 
    status: "ok", 
    service: "users-microservice",
    database: AppDataSource.isInitialized ? "connected" : "disconnected" 
  });
});

// Initialize Database and Start Server
AppDataSource.initialize()
  .then(() => {
    console.log("UsersMicroservice - Data Source initialized!");
    app.listen(PORT, () => {
      console.log(`UsersMicroservice running on port ${PORT}`);
      console.log(`Swagger docs available at http://localhost:${PORT}/api-docs`);
    });
  })
  .catch((err) => {
    console.error("Error during Data Source initialization", err);
  });
