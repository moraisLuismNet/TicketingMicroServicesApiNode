"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.UserService = void 0;
const data_source_1 = require("../../infrastructure/database/data-source");
const User_1 = require("../../domain/entities/User");
class UserService {
    get userRepository() {
        return data_source_1.AppDataSource.getRepository(User_1.User);
    }
    async getUserById(id) {
        return await this.userRepository.findOneBy({ id });
    }
    async getAllUsers(role, isActive) {
        const where = {};
        if (role !== undefined)
            where.role = role;
        if (isActive !== undefined)
            where.isActive = isActive;
        return await this.userRepository.findBy(where);
    }
    async updateUser(id, request) {
        const user = await this.userRepository.findOneBy({ id });
        if (!user) {
            throw new Error("User not found");
        }
        if (request.username)
            user.username = request.username;
        if (request.email)
            user.email = request.email;
        if (request.fullName)
            user.fullName = request.fullName;
        if (request.role !== undefined)
            user.role = request.role;
        const result = await this.userRepository.save(user);
        return result;
    }
    static toResponse(user) {
        return {
            id: user.id,
            username: user.username,
            email: user.email,
            fullName: user.fullName,
            role: user.role,
            isActive: user.isActive,
            createdAt: user.createdAt.toISOString(),
            updatedAt: user.updatedAt.toISOString(),
        };
    }
}
exports.UserService = UserService;
//# sourceMappingURL=UserService.js.map