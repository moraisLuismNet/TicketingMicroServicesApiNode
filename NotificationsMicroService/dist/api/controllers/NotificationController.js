"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.NotificationController = void 0;
const NotificationService_1 = require("../../application/services/NotificationService");
class NotificationController {
    notificationService = new NotificationService_1.NotificationService();
    async getMyNotifications(req, res) {
        try {
            const userId = req.user.id;
            const page = parseInt(req.query.page) || 1;
            const pageSize = parseInt(req.query.pageSize) || 10;
            const result = await this.notificationService.getMyNotifications(userId, page, pageSize);
            res.json(result);
        }
        catch (error) {
            res.status(500).json({ message: error.message });
        }
    }
    async markAsRead(req, res) {
        try {
            const userId = req.user.id;
            const idParam = req.params.id;
            const id = parseInt(Array.isArray(idParam) ? idParam[0] : idParam);
            const result = await this.notificationService.markAsRead(id, userId);
            res.json(result);
        }
        catch (error) {
            res.status(400).json({ message: error.message });
        }
    }
    async markAllAsRead(req, res) {
        try {
            const userId = req.user.id;
            await this.notificationService.markAllAsRead(userId);
            res.json({ message: "All notifications marked as read" });
        }
        catch (error) {
            res.status(400).json({ message: error.message });
        }
    }
    async create(req, res) {
        try {
            const { userId, title, message } = req.body;
            const result = await this.notificationService.notify(userId, title, message);
            res.status(201).json(result);
        }
        catch (error) {
            res.status(400).json({ message: error.message });
        }
    }
    async getById(req, res) {
        try {
            const userId = req.user.id;
            const idParam = req.params.id;
            const id = parseInt(Array.isArray(idParam) ? idParam[0] : idParam);
            const result = await this.notificationService.getNotificationById(id, userId);
            res.json(result);
        }
        catch (error) {
            res.status(404).json({ message: error.message });
        }
    }
}
exports.NotificationController = NotificationController;
//# sourceMappingURL=NotificationController.js.map