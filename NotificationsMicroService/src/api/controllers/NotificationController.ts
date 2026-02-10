import { Request, Response } from "express";
import { NotificationService } from "../../application/services/NotificationService";

export class NotificationController {
  private notificationService = new NotificationService();

  async getMyNotifications(req: Request, res: Response) {
    try {
      const userId = (req as any).user.id;
      const page = parseInt(req.query.page as string) || 1;
      const pageSize = parseInt(req.query.pageSize as string) || 10;
      const result = await this.notificationService.getMyNotifications(userId, page, pageSize);
      res.json(result);
    } catch (error: any) {
      res.status(500).json({ message: error.message });
    }
  }

  async markAsRead(req: Request, res: Response) {
    try {
      const userId = (req as any).user.id;
      const idParam = req.params.id;
      const id = parseInt(Array.isArray(idParam) ? idParam[0]! : idParam!);
      const result = await this.notificationService.markAsRead(id, userId);
      res.json(result);
    } catch (error: any) {
      res.status(400).json({ message: error.message });
    }
  }

  async markAllAsRead(req: Request, res: Response) {
    try {
      const userId = (req as any).user.id;
      await this.notificationService.markAllAsRead(userId);
      res.json({ message: "All notifications marked as read" });
    } catch (error: any) {
      res.status(400).json({ message: error.message });
    }
  }

  async create(req: Request, res: Response) {
    try {
      const { userId, title, message } = req.body;
      const authToken = req.headers.authorization;
      const result = await this.notificationService.notify(userId, title, message, authToken);
      res.status(201).json(result);
    } catch (error: any) {
      res.status(400).json({ message: error.message });
    }
  }

  async getById(req: Request, res: Response) {
    try {
      const userId = (req as any).user.id;
      const idParam = req.params.id;
      const id = parseInt(Array.isArray(idParam) ? idParam[0]! : idParam!);
      const result = await this.notificationService.getNotificationById(id, userId);
      res.json(result);
    } catch (error: any) {
      res.status(404).json({ message: error.message });
    }
  }
}
