"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const TicketController_1 = require("../controllers/TicketController");
const AuthMiddleware_1 = require("../middlewares/AuthMiddleware");
const UploadMiddleware_1 = require("../middlewares/UploadMiddleware");
// Define UserRole enum locally for routes
var UserRole;
(function (UserRole) {
    UserRole[UserRole["Customer"] = 0] = "Customer";
    UserRole[UserRole["Agent"] = 1] = "Agent";
    UserRole[UserRole["Admin"] = 2] = "Admin";
})(UserRole || (UserRole = {}));
const router = (0, express_1.Router)();
const ticketController = new TicketController_1.TicketController();
router.use(AuthMiddleware_1.authMiddleware);
/**
 * @openapi
 * /api/tickets/{id}/attachments:
 *   post:
 *     tags:
 *       - Tickets
 *     summary: Upload an attachment to a ticket
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *     requestBody:
 *       required: true
 *       content:
 *         multipart/form-data:
 *           schema:
 *             type: object
 *             properties:
 *               file:
 *                 type: string
 *                 format: binary
 *     responses:
 *       201:
 *         description: Attachment uploaded successfully
 */
router.post("/:id/attachments", UploadMiddleware_1.upload.single("file"), (req, res) => ticketController.uploadAttachment(req, res));
/**
 * @openapi
 * /api/tickets/{id}/attachments/{attachmentId}:
 *   get:
 *     tags:
 *       - Tickets
 *     summary: Get attachment details
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *       - in: path
 *         name: attachmentId
 *         required: true
 *         schema:
 *           type: integer
 *     responses:
 *       200:
 *         description: Attachment details
 */
router.get("/:id/attachments/:attachmentId", (req, res) => ticketController.getAttachment(req, res));
/**
 * @openapi
 * /api/tickets:
 *   post:
 *     tags:
 *       - Tickets
 *     summary: Create a new ticket
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - title
 *               - description
 *             properties:
 *               title:
 *                 type: string
 *               description:
 *                 type: string
 *               priority:
 *                 type: number
 *     responses:
 *       201:
 *         description: Ticket created
 *   get:
 *     tags:
 *       - Tickets
 *     summary: Get all tickets
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: List of tickets
 */
router.post("/", (req, res) => ticketController.create(req, res));
router.get("/", (req, res) => ticketController.getAll(req, res));
/**
 * @openapi
 * /api/tickets/my:
 *   get:
 *     tags:
 *       - Tickets
 *     summary: Get tickets for the current user (Customer/Agent)
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: query
 *         name: page
 *         schema:
 *           type: integer
 *       - in: query
 *         name: pageSize
 *         schema:
 *           type: integer
 *     responses:
 *       200:
 *         description: List of tickets for the current user
 */
router.get("/my", (req, res) => ticketController.getMyTickets(req, res));
/**
 * @openapi
 * /api/tickets/{id}:
 *   get:
 *     tags:
 *       - Tickets
 *     summary: Get ticket by ID
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: Ticket details
 *   put:
 *     tags:
 *       - Tickets
 *     summary: Update ticket details
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               title:
 *                 type: string
 *               description:
 *                 type: string
 *               priority:
 *                 type: number
 *               status:
 *                 type: number
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: Ticket updated
 *   delete:
 *     tags:
 *       - Tickets
 *     summary: Delete a ticket (Admin only)
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       204:
 *         description: Ticket deleted
 */
router.get("/:id", (req, res) => ticketController.getById(req, res));
router.put("/:id", (req, res) => ticketController.update(req, res));
router.delete("/:id", (0, AuthMiddleware_1.roleMiddleware)([UserRole.Admin]), (req, res) => ticketController.delete(req, res));
/**
 * @openapi
 * /api/tickets/{id}/status:
 *   patch:
 *     tags:
 *       - Tickets
 *     summary: Update ticket status (Agent/Admin only)
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - status
 *             properties:
 *               status:
 *                 type: number
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: Status updated
 */
/**
 * @openapi
 * /api/tickets/{id}/assign:
 *   post:
 *     tags:
 *       - Tickets
 *     summary: Assign a ticket to an agent (Agent/Admin only)
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - agentId
 *             properties:
 *               agentId:
 *                 type: number
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: Ticket assigned
 */
router.patch("/:id/status", (0, AuthMiddleware_1.roleMiddleware)([UserRole.Agent, UserRole.Admin]), (req, res) => ticketController.updateStatus(req, res));
router.post("/:id/assign", (0, AuthMiddleware_1.roleMiddleware)([UserRole.Agent, UserRole.Admin]), (req, res) => ticketController.assign(req, res));
exports.default = router;
//# sourceMappingURL=TicketRoutes.js.map