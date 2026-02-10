import "reflect-metadata";
import { DataSource } from "typeorm";
import dotenv from "dotenv";
import { Notification } from "../../domain/entities/Notification";

dotenv.config();

export const AppDataSource = new DataSource({
  type: "postgres",
  host: process.env.DB_HOST || "localhost",
  port: parseInt(process.env.DB_PORT || "5432"),
  username: process.env.DB_USERNAME || "postgres",
  password: process.env.DB_PASSWORD || "postgres",
  database: process.env.DB_DATABASE || "notifications-db",
  synchronize: true,
  logging: false,
  entities: [Notification],
  subscribers: [],
  migrations: [],
});
