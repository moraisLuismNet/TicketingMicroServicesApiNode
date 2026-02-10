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
const TicketRoutes_1 = __importDefault(require("./api/routes/TicketRoutes"));
dotenv_1.default.config();
const app = (0, express_1.default)();
const PORT = process.env.PORT || 5002;
app.use((0, cors_1.default)());
app.use(express_1.default.json());
// Swagger Configuration
const swaggerOptions = {
    definition: {
        openapi: "3.0.0",
        info: {
            title: "TicketsMicroservice API",
            version: "1.0.0",
            description: "API for managing tickets and attachments",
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
app.use("/api/tickets", TicketRoutes_1.default);
app.get("/health", (req, res) => {
    res.json({
        status: "ok",
        service: "tickets-microservice",
        database: data_source_1.AppDataSource.isInitialized ? "connected" : "disconnected"
    });
});
// Initialize Database and Start Server
data_source_1.AppDataSource.initialize()
    .then(() => {
    console.log("TicketsMicroservice - Data Source initialized!");
    app.listen(PORT, () => {
        console.log(`TicketsMicroservice running on port ${PORT}`);
        console.log(`Swagger docs available at http://localhost:${PORT}/api-docs`);
    });
})
    .catch((err) => {
    console.error("Error during Data Source initialization", err);
});
//# sourceMappingURL=index.js.map