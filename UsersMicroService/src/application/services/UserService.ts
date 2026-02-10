import { AppDataSource } from "../../infrastructure/database/data-source";
import { User } from "../../domain/entities/User";
import { UserRole } from "../../domain/enums";
import { UpdateUserRequest, UserResponse } from "../dtos/UserDtos";

export class UserService {
  private get userRepository() {
    return AppDataSource.getRepository(User);
  }

  async getUserById(id: number): Promise<User | null> {
    return await this.userRepository.findOneBy({ id });
  }

  async getAllUsers(role?: UserRole, isActive?: boolean): Promise<User[]> {
    const where: any = {};
    if (role !== undefined) where.role = role;
    if (isActive !== undefined) where.isActive = isActive;
    
    return await this.userRepository.findBy(where);
  }

  async updateUser(id: number, request: UpdateUserRequest, currentUserId?: number, authHeader?: string): Promise<User> {
    const user = await this.userRepository.findOneBy({ id });
    if (!user) {
      throw new Error("User not found");
    }

    const oldValues = { ...user };
    let isDirty = false;

    if (request.username) { user.username = request.username; isDirty = true; }
    if (request.email) { user.email = request.email; isDirty = true; }
    if (request.fullName) { user.fullName = request.fullName; isDirty = true; }
    if (request.role !== undefined) { user.role = request.role; isDirty = true; }

    const result = await this.userRepository.save(user);

    if (isDirty && currentUserId) {
      await this.triggerAuditLog(currentUserId, "UPDATE", "User", id, oldValues, result, authHeader);
    }

    return result;
  }

  private async triggerAuditLog(userId: number, action: string, entityName: string, recordId: number, oldValues: any, newValues: any, authHeader?: string) {
    try {
      await fetch("http://localhost:5003/api/audit-logs", {
        method: "POST",
        headers: {
          "Accept": "application/json",
          "Content-Type": "application/json",
          "Authorization": authHeader || ""
        },
        body: JSON.stringify({ userId, action, entityName, recordId, oldValues, newValues })
      });
    } catch (error) {
      console.error(`Failed to trigger audit log:`, error);
    }
  }

  static toResponse(user: User): UserResponse {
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
