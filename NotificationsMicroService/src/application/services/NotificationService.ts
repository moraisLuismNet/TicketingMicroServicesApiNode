import { AppDataSource } from "../../infrastructure/database/data-source";
import { Notification } from "../../domain/entities/Notification";
import { EmailService } from "../../infrastructure/services/EmailService";

export class NotificationService {
  private get notificationRepository() {
    return AppDataSource.getRepository(Notification);
  }
  private emailService = new EmailService();

  async notify(userId: number, title: string, message: string, authToken?: string): Promise<Notification> {
    const notification = this.notificationRepository.create({
      userId,
      title,
      message,
      isRead: false,
      status: "Pending"
    });

    const savedNotification = await this.notificationRepository.save(notification);

    try {
      // Fetch user's email from UsersMicroService
      // Port 5001 as seen in vite.config.ts and previous research
      const userResponse = await fetch(`http://localhost:5001/api/users/${userId}`, {
        method: "GET",
        headers: {
          "Accept": "application/json",
          "Content-Type": "application/json",
          ...(authToken ? { "Authorization": authToken } : {})
        }
      });

      if (!userResponse.ok) {
        throw new Error(`Failed to fetch user data: ${userResponse.statusText}`);
      }

      const userData = await userResponse.json() as any;
      const userEmail = userData.email;

      if (!userEmail) {
        throw new Error("User email not found");
      }

      // Send email
      await this.emailService.sendEmail(userEmail, title, message);

      // Update status to Sent
      savedNotification.status = "Sent";
      await this.notificationRepository.save(savedNotification);

    } catch (error: any) {
      console.error(`Error processing notification ${savedNotification.id}:`, error);
      savedNotification.status = "Failed";
      savedNotification.errorMessage = error.message;
      await this.notificationRepository.save(savedNotification);
    }

    return savedNotification;
  }

  async getMyNotifications(userId: number, page: number = 1, pageSize: number = 10): Promise<{ data: Notification[], total: number }> {
    const [notifications, total] = await this.notificationRepository.findAndCount({
      where: { userId },
      skip: (page - 1) * pageSize,
      take: pageSize,
      order: { createdAt: "DESC" }
    });
    return { data: notifications, total };
  }

  async markAsRead(id: number, userId: number): Promise<Notification> {
    const notification = await this.notificationRepository.findOne({
      where: { id, userId }
    });
    if (!notification) throw new Error("Notification not found");

    notification.isRead = true;
    notification.readAt = new Date();
    return await this.notificationRepository.save(notification);
  }

  async markAllAsRead(userId: number): Promise<void> {
    await this.notificationRepository.update(
      { userId, isRead: false },
      { isRead: true, readAt: new Date() }
    );
  }

  async getNotificationById(id: number, userId: number): Promise<Notification> {
    const notification = await this.notificationRepository.findOne({
      where: { id, userId }
    });
    if (!notification) throw new Error("Notification not found");
    return notification;
  }
}
