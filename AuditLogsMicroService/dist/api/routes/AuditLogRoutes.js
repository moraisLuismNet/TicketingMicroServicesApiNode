"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const AuditLogController_1 = require("../controllers/AuditLogController");
const AuthMiddleware_1 = require("../middlewares/AuthMiddleware");
var UserRole;
(function (UserRole) {
    UserRole[UserRole["Customer"] = 0] = "Customer";
    UserRole[UserRole["Agent"] = 1] = "Agent";
    UserRole[UserRole["Admin"] = 2] = "Admin";
})(UserRole || (UserRole = {}));
const router = (0, express_1.Router)();
const auditLogController = new AuditLogController_1.AuditLogController();
router.use(AuthMiddleware_1.authMiddleware);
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
router.get("/", (0, AuthMiddleware_1.roleMiddleware)([UserRole.Admin, UserRole.Agent]), (req, res) => auditLogController.getAll(req, res));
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
router.get("/:entityName/:recordId", (req, res) => auditLogController.getByEntity(req, res));
exports.default = router;
//# sourceMappingURL=AuditLogRoutes.js.map