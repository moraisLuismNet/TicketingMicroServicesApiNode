import { Request, Response } from "express";
import { UserService } from "../../application/services/UserService";
import { UserRole } from "../../domain/enums";

export class UserController {
  private userService = new UserService();

  async getMe(req: Request, res: Response) {
    try {
      const userId = (req as any).user.id;
      const user = await this.userService.getUserById(userId);
      if (!user) return res.status(404).json({ message: "User not found" });
      res.json(UserService.toResponse(user));
    } catch (error: any) {
      res.status(500).json({ message: error.message });
    }
  }

  async updateMe(req: Request, res: Response) {
    try {
      const userId = (req as any).user.id;
      // Users shouldn't be able to change their own role unless they are admin
      if (req.body.role && (req as any).user.role !== UserRole.Admin) {
        delete req.body.role;
      }
      const authHeader = req.headers.authorization;
      const result = await this.userService.updateUser(userId, req.body, userId, authHeader);
      res.json(UserService.toResponse(result));
    } catch (error: any) {
      res.status(400).json({ message: error.message });
    }
  }

  async getById(req: Request, res: Response) {
    try {
      const idParam = req.params.id;
      const idStr = Array.isArray(idParam) ? idParam[0] : idParam;
      const id = parseInt(idStr!);
      const user = await this.userService.getUserById(id);
      if (!user) return res.status(404).json({ message: "User not found" });
      res.json(UserService.toResponse(user));
    } catch (error: any) {
      res.status(500).json({ message: error.message });
    }
  }

  async getAll(req: Request, res: Response) {
    try {
      const role = req.query.role ? parseInt(req.query.role as string) : undefined;
      const users = await this.userService.getAllUsers(role);
      res.json(users.map(u => UserService.toResponse(u)));
    } catch (error: any) {
      res.status(500).json({ message: error.message });
    }
  }

  async update(req: Request, res: Response) {
    try {
      const idParam = req.params.id;
      const idStr = Array.isArray(idParam) ? idParam[0] : idParam;
      const id = parseInt(idStr!);
      const authHeader = req.headers.authorization;
      const currentUserId = (req as any).user.id;
      const result = await this.userService.updateUser(id, req.body, currentUserId, authHeader);
      res.json(UserService.toResponse(result));
    } catch (error: any) {
      res.status(400).json({ message: error.message });
    }
  }
}
