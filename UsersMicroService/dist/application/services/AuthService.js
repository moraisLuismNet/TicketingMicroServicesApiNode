"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.AuthService = void 0;
const bcryptjs_1 = __importDefault(require("bcryptjs"));
const jsonwebtoken_1 = __importDefault(require("jsonwebtoken"));
const data_source_1 = require("../../infrastructure/database/data-source");
const User_1 = require("../../domain/entities/User");
const enums_1 = require("../../domain/enums");
class AuthService {
    get userRepository() {
        return data_source_1.AppDataSource.getRepository(User_1.User);
    }
    async register(request) {
        const existingUser = await this.userRepository.findOneBy({ email: request.email });
        if (existingUser) {
            throw new Error("User with this email already exists");
        }
        const passwordHash = await bcryptjs_1.default.hash(request.password.toString(), 10);
        const user = this.userRepository.create({
            username: request.username,
            email: request.email,
            passwordHash,
            fullName: request.fullName,
            role: request.role || enums_1.UserRole.Customer,
            isActive: true,
        });
        await this.userRepository.save(user);
        const token = this.generateToken(user);
        return {
            id: user.id,
            username: user.username,
            email: user.email,
            fullName: user.fullName,
            role: user.role,
            token,
        };
    }
    async login(request) {
        const user = await this.userRepository.findOneBy({ email: request.email });
        if (!user || !user.isActive) {
            throw new Error("Invalid credentials");
        }
        const isPasswordValid = await bcryptjs_1.default.compare(request.password.toString(), user.passwordHash);
        if (!isPasswordValid) {
            throw new Error("Invalid credentials");
        }
        const token = this.generateToken(user);
        return {
            id: user.id,
            username: user.username,
            email: user.email,
            fullName: user.fullName,
            role: user.role,
            token,
        };
    }
    generateToken(user) {
        const secret = process.env.JWT_SECRET || "default_secret";
        const expiresIn = process.env.JWT_EXPIRES_IN || "1h";
        return jsonwebtoken_1.default.sign({
            id: user.id,
            email: user.email,
            role: user.role,
        }, secret, { expiresIn: expiresIn });
    }
}
exports.AuthService = AuthService;
//# sourceMappingURL=AuthService.js.map