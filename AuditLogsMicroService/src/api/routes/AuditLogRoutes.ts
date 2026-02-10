import { Router } from "express";
import { AuditLogController } from "../controllers/AuditLogController";
import { authMiddleware, roleMiddleware } from "../middlewares/AuthMiddleware";

enum UserRole {
  Customer = 0,
  Agent = 1,
  Admin = 2,
}

const router = Router();
const auditLogController = new AuditLogController();

router.use(authMiddleware);

/**
 * @openapi
 * /api/audit-logs:
 *   get:
 *     tags:
 *       - AuditLogs
 *     summary: Get all audit logs (Admin/Agent only)
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: List of audit logs
 */
router.get("/", roleMiddleware([UserRole.Admin, UserRole.Agent]), (req, res) => 
  auditLogController.getAll(req, res)
);

/**
 * @openapi
 * /api/audit-logs:
 *   post:
 *     tags:
 *       - AuditLogs
 *     summary: Create a new audit log
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       201:
 *         description: Audit log created
 */
router.post("/", (req, res) => auditLogController.create(req, res));

/**
 * @openapi
 * /api/audit-logs/{entityName}/{recordId}:
 *   get:
 *     tags:
 *       - AuditLogs
 *     summary: Get audit logs for a specific entity record
 *     parameters:
 *       - in: path
 *         name: entityName
 *         required: true
 *         schema:
 *           type: string
 *       - in: path
 *         name: recordId
 *         required: true
 *         schema:
 *           type: integer
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: Audit logs for the entity
 */
router.get("/:entityName/:recordId", (req, res) => 
  auditLogController.getByEntity(req, res)
);

export default router;
