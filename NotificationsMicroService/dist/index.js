"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = __importDefault(require("express"));
const cors_1 = __importDefault(require("cors"));
const dotenv_1 = __importDefault(require("dotenv"));
require("reflect-metadata");
const swagger_ui_express_1 = __importDefault(require("swagger-ui-express"));
const swagger_jsdoc_1 = __importDefault(require("swagger-jsdoc"));
const data_source_1 = require("./infrastructure/database/data-source");
const NotificationRoutes_1 = __importDefault(require("./api/routes/NotificationRoutes"));
dotenv_1.default.config();
const app = (0, express_1.default)();
const PORT = process.env.PORT || 5004;
app.use((0, cors_1.default)());
app.use(express_1.default.json());
// Swagger Configuration
const swaggerOptions = {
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
const swaggerDocs = (0, swagger_jsdoc_1.default)(swaggerOptions);
app.use("/api-docs", swagger_ui_express_1.default.serve, swagger_ui_express_1.default.setup(swaggerDocs));
// Routes
app.use("/api/notifications", NotificationRoutes_1.default);
app.get("/health", (req, res) => {
    res.json({
        status: "ok",
        service: "notifications-microservice",
        database: data_source_1.AppDataSource.isInitialized ? "connected" : "disconnected"
    });
});
// Initialize Database and Start Server
const startServer = async () => {
    try {
        console.log("Starting database initialization...");
        await data_source_1.AppDataSource.initialize();
        console.log("NotificationsMicroservice - Data Source initialized!");
        const server = app.listen(PORT, () => {
            console.log(`[PID: ${process.pid}] NotificationsMicroservice running on port ${PORT}`);
            console.log(`[PID: ${process.pid}] Swagger docs available at http://localhost:${PORT}/api-docs`);
        });
        server.on('error', (err) => {
            if (err.code === 'EADDRINUSE') {
                console.error(`[PID: ${process.pid}] Port ${PORT} is already in use`);
            }
            else {
                console.error(`[PID: ${process.pid}] Server error:`, err);
            }
            process.exit(1);
        });
    }
    catch (err) {
        console.error("Error during Data Source initialization", err);
        process.exit(1);
    }
};
startServer();
process.on('unhandledRejection', (reason, promise) => {
    console.log('Unhandled Rejection at:', promise, 'reason:', reason);
});
//# sourceMappingURL=index.js.map