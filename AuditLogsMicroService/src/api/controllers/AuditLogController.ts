import { Request, Response } from "express";
import { AuditLogService } from "../../application/services/AuditLogService";

export class AuditLogController {
  private auditLogService = new AuditLogService();

  async create(req: Request, res: Response) {
    try {
      const { userId, action, entityName, recordId, oldValues, newValues } = req.body;
      await this.auditLogService.log(userId, action, entityName, recordId, oldValues, newValues);
      res.status(201).json({ message: "Audit log created successfully" });
    } catch (error: any) {
      res.status(400).json({ message: error.message });
    }
  }

  async getAll(req: Request, res: Response) {
    try {
      const page = parseInt(req.query.page as string) || 1;
      const pageSize = parseInt(req.query.pageSize as string) || 10;
      const result = await this.auditLogService.getAll(page, pageSize);
      res.json(result);
    } catch (error: any) {
      res.status(500).json({ message: error.message });
    }
  }

  async getByEntity(req: Request, res: Response) {
    try {
      const entityNameParam = req.params.entityName;
      const entityName = Array.isArray(entityNameParam) ? entityNameParam[0]! : entityNameParam!;
      const recordIdParam = req.params.recordId;
      const recordId = parseInt(Array.isArray(recordIdParam) ? recordIdParam[0]! : recordIdParam!);
      const result = await this.auditLogService.getByEntity(entityName, recordId);
      res.json(result);
    } catch (error: any) {
      res.status(500).json({ message: error.message });
    }
  }
}
