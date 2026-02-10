"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.AuditLogService = void 0;
const data_source_1 = require("../../infrastructure/database/data-source");
const AuditLog_1 = require("../../domain/entities/AuditLog");
class AuditLogService {
    get auditLogRepository() {
        return data_source_1.AppDataSource.getRepository(AuditLog_1.AuditLog);
    }
    async log(userId, action, entityName, recordId, oldValues, newValues) {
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
    async getAll(page = 1, pageSize = 10) {
        const [logs, total] = await this.auditLogRepository.findAndCount({
            skip: (page - 1) * pageSize,
            take: pageSize,
            order: { createdAt: "DESC" }
        });
        return { data: logs, total };
    }
    async getByEntity(entityName, recordId) {
        return await this.auditLogRepository.find({
            where: { entityName, recordId },
            order: { createdAt: "DESC" }
        });
    }
}
exports.AuditLogService = AuditLogService;
//# sourceMappingURL=AuditLogService.js.map