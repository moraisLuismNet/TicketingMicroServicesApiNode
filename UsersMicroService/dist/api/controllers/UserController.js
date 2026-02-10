"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.UserController = void 0;
const UserService_1 = require("../../application/services/UserService");
const enums_1 = require("../../domain/enums");
class UserController {
    userService = new UserService_1.UserService();
    async getMe(req, res) {
        try {
            const userId = req.user.id;
            const user = await this.userService.getUserById(userId);
            if (!user)
                return res.status(404).json({ message: "User not found" });
            res.json(UserService_1.UserService.toResponse(user));
        }
        catch (error) {
            res.status(500).json({ message: error.message });
        }
    }
    async updateMe(req, res) {
        try {
            const userId = req.user.id;
            // Users shouldn't be able to change their own role unless they are admin
            if (req.body.role && req.user.role !== enums_1.UserRole.Admin) {
                delete req.body.role;
            }
            const result = await this.userService.updateUser(userId, req.body);
            res.json(UserService_1.UserService.toResponse(result));
        }
        catch (error) {
            res.status(400).json({ message: error.message });
        }
    }
    async getById(req, res) {
        try {
            const idParam = req.params.id;
            const idStr = Array.isArray(idParam) ? idParam[0] : idParam;
            const id = parseInt(idStr);
            const user = await this.userService.getUserById(id);
            if (!user)
                return res.status(404).json({ message: "User not found" });
            res.json(UserService_1.UserService.toResponse(user));
        }
        catch (error) {
            res.status(500).json({ message: error.message });
        }
    }
    async getAll(req, res) {
        try {
            const role = req.query.role ? parseInt(req.query.role) : undefined;
            const users = await this.userService.getAllUsers(role);
            res.json(users.map(u => UserService_1.UserService.toResponse(u)));
        }
        catch (error) {
            res.status(500).json({ message: error.message });
        }
    }
    async update(req, res) {
        try {
            const idParam = req.params.id;
            const idStr = Array.isArray(idParam) ? idParam[0] : idParam;
            const id = parseInt(idStr);
            const result = await this.userService.updateUser(id, req.body);
            res.json(UserService_1.UserService.toResponse(result));
        }
        catch (error) {
            res.status(400).json({ message: error.message });
        }
    }
}
exports.UserController = UserController;
//# sourceMappingURL=UserController.js.map