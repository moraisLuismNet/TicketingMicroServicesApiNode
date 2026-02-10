"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.AuditLogController = void 0;
const AuditLogService_1 = require("../../application/services/AuditLogService");
class AuditLogController {
    auditLogService = new AuditLogService_1.AuditLogService();
    async getAll(req, res) {
        try {
            const page = parseInt(req.query.page) || 1;
            const pageSize = parseInt(req.query.pageSize) || 10;
            const result = await this.auditLogService.getAll(page, pageSize);
            res.json(result);
        }
        catch (error) {
            res.status(500).json({ message: error.message });
        }
    }
    async getByEntity(req, res) {
        try {
            const entityNameParam = req.params.entityName;
            const entityName = Array.isArray(entityNameParam) ? entityNameParam[0] : entityNameParam;
            const recordIdParam = req.params.recordId;
            const recordId = parseInt(Array.isArray(recordIdParam) ? recordIdParam[0] : recordIdParam);
            const result = await this.auditLogService.getByEntity(entityName, recordId);
            res.json(result);
        }
        catch (error) {
            res.status(500).json({ message: error.message });
        }
    }
}
exports.AuditLogController = AuditLogController;
//# sourceMappingURL=AuditLogController.js.map