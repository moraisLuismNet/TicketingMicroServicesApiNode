"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.AuthController = void 0;
const AuthService_1 = require("../../application/services/AuthService");
class AuthController {
    authService = new AuthService_1.AuthService();
    async login(req, res) {
        try {
            const result = await this.authService.login(req.body);
            res.json(result);
        }
        catch (error) {
            res.status(401).json({ message: error.message });
        }
    }
    async register(req, res) {
        try {
            const result = await this.authService.register(req.body);
            res.json(result);
        }
        catch (error) {
            res.status(400).json({ message: error.message });
        }
    }
}
exports.AuthController = AuthController;
//# sourceMappingURL=AuthController.js.map