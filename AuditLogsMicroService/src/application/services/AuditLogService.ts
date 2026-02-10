import { AppDataSource } from "../../infrastructure/database/data-source";
import { AuditLog } from "../../domain/entities/AuditLog";

export class AuditLogService {
  private get auditLogRepository() {
    return AppDataSource.getRepository(AuditLog);
  }

  async log(userId: number, action: string, entityName: string, recordId: number, oldValues: any, newValues: any): Promise<void> {
    const auditLog = this.auditLogRepository.create({
      userId,
      action,
      entityName,
      recordId,
      oldValues: JSON.stringify(oldValues),
      newValues: JSON.stringify(newValues),
    });
    await this.auditLogRepository.save(auditLog);
  }

  async getAll(page: number = 1, pageSize: number = 10): Promise<{ data: AuditLog[], total: number }> {
    const [logs, total] = await this.auditLogRepository.findAndCount({
      skip: (page - 1) * pageSize,
      take: pageSize,
      order: { createdAt: "DESC" }
    });
    return { data: logs, total };
  }

  async getByEntity(entityName: string, recordId: number): Promise<AuditLog[]> {
    return await this.auditLogRepository.find({
      where: { entityName, recordId },
      order: { createdAt: "DESC" }
    });
  }
}
