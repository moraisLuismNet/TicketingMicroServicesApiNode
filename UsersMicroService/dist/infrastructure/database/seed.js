"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const data_source_1 = require("./data-source");
const User_1 = require("../../domain/entities/User");
const enums_1 = require("../../domain/enums");
const bcryptjs_1 = __importDefault(require("bcryptjs"));
async function seed() {
    try {
        await data_source_1.AppDataSource.initialize();
        console.log("Database initialized for seeding.");
        const userRepository = data_source_1.AppDataSource.getRepository(User_1.User);
        const seedUsers = [
            {
                username: "luism.desarrollo",
                email: "luism.desarrollo@gmail.com",
                fullName: "luism.desarrollo",
                passwordHash: await bcryptjs_1.default.hash("123456", 10),
                role: enums_1.UserRole.Admin,
                isActive: true,
            },
            {
                username: "LuismDev",
                email: "morais.luism.dev@gmail.com",
                fullName: "LuismDev",
                passwordHash: await bcryptjs_1.default.hash("123456", 10),
                role: enums_1.UserRole.Agent,
                isActive: true,
            },
            {
                username: "LuisM",
                email: "morais.luism.net@gmail.com",
                fullName: "LuisM",
                passwordHash: await bcryptjs_1.default.hash("12345678", 10),
                role: enums_1.UserRole.Customer,
                isActive: true,
            },
        ];
        for (const data of seedUsers) {
            const existingUser = await userRepository.findOneBy({ username: data.username });
            if (existingUser) {
                console.log(`User ${data.username} already exists. Updating...`);
                userRepository.merge(existingUser, data);
                await userRepository.save(existingUser);
            }
            else {
                console.log(`Creating user ${data.username}...`);
                const user = userRepository.create(data);
                await userRepository.save(user);
            }
        }
        console.log("Seeding completed successfully.");
        await data_source_1.AppDataSource.destroy();
    }
    catch (error) {
        console.error("Error during seeding:", error);
        process.exit(1);
    }
}
seed();
//# sourceMappingURL=seed.js.map