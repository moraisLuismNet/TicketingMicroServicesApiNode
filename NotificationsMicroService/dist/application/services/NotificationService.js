"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.NotificationService = void 0;
const data_source_1 = require("../../infrastructure/database/data-source");
const Notification_1 = require("../../domain/entities/Notification");
const EmailService_1 = require("../../infrastructure/services/EmailService");
class NotificationService {
    get notificationRepository() {
        return data_source_1.AppDataSource.getRepository(Notification_1.Notification);
    }
    emailService = new EmailService_1.EmailService();
    async notify(userId, title, message) {
        const notification = this.notificationRepository.create({
            userId,
            title,
            message,
            isRead: false,
            status: "Pending"
        });
        const savedNotification = await this.notificationRepository.save(notification);
        try {
            // 1. Fetch user's email from UsersMicroService
            // Port 5001 as seen in vite.config.ts and previous research
            // We'll try to fetch it. In a real scenario, we might need an internal token or API key.
            const userResponse = await fetch(`http://localhost:5001/api/users/${userId}`, {
                method: "GET",
                headers: {
                    "Accept": "application/json",
                    "Content-Type": "application/json",
                    // Forwarding authorization might be tricky if this is triggered internally, 
                    // but for now we assume it's reachable or we might need to handle 401/403.
                }
            });
            if (!userResponse.ok) {
                throw new Error(`Failed to fetch user data: ${userResponse.statusText}`);
            }
            const userData = await userResponse.json();
            const userEmail = userData.email;
            if (!userEmail) {
                throw new Error("User email not found");
            }
            // 2. Send email
            await this.emailService.sendEmail(userEmail, title, message);
            // 3. Update status to Sent
            savedNotification.status = "Sent";
            await this.notificationRepository.save(savedNotification);
        }
        catch (error) {
            console.error(`Error processing notification ${savedNotification.id}:`, error);
            savedNotification.status = "Failed";
            savedNotification.errorMessage = error.message;
            await this.notificationRepository.save(savedNotification);
        }
        return savedNotification;
    }
    async getMyNotifications(userId, page = 1, pageSize = 10) {
        const [notifications, total] = await this.notificationRepository.findAndCount({
            where: { userId },
            skip: (page - 1) * pageSize,
            take: pageSize,
            order: { createdAt: "DESC" }
        });
        return { data: notifications, total };
    }
    async markAsRead(id, userId) {
        const notification = await this.notificationRepository.findOne({
            where: { id, userId }
        });
        if (!notification)
            throw new Error("Notification not found");
        notification.isRead = true;
        notification.readAt = new Date();
        return await this.notificationRepository.save(notification);
    }
    async markAllAsRead(userId) {
        await this.notificationRepository.update({ userId, isRead: false }, { isRead: true, readAt: new Date() });
    }
    async getNotificationById(id, userId) {
        const notification = await this.notificationRepository.findOne({
            where: { id, userId }
        });
        if (!notification)
            throw new Error("Notification not found");
        return notification;
    }
}
exports.NotificationService = NotificationService;
//# sourceMappingURL=NotificationService.js.map