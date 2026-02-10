"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const UserController_1 = require("../controllers/UserController");
const AuthMiddleware_1 = require("../middlewares/AuthMiddleware");
const enums_1 = require("../../domain/enums");
const router = (0, express_1.Router)();
const userController = new UserController_1.UserController();
router.use(AuthMiddleware_1.authMiddleware);
/**
 * @openapi
 * /api/users/me:
 *   get:
 *     tags:
 *       - Users
 *     summary: Get my profile
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: My profile details
 *   put:
 *     tags:
 *       - Users
 *     summary: Update my profile
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               fullName:
 *                 type: string
 *     responses:
 *       200:
 *         description: Profile updated
 */
router.get("/me", (req, res) => userController.getMe(req, res));
router.put("/me", (req, res) => userController.updateMe(req, res));
/**
 * @openapi
 * /api/users:
 *   get:
 *     tags:
 *       - Users
 *     summary: Get all users (Admin/Agent only)
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: List of users
 */
router.get("/", (0, AuthMiddleware_1.roleMiddleware)([enums_1.UserRole.Admin, enums_1.UserRole.Agent]), (req, res) => userController.getAll(req, res));
/**
 * @openapi
 * /api/users/{id}:
 *   get:
 *     tags:
 *       - Users
 *     summary: Get user by ID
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
 *         description: User details
 *   put:
 *     tags:
 *       - Users
 *     summary: Update user (Admin only)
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
 *               fullName:
 *                 type: string
 *               role:
 *                 type: number
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: User updated
 */
router.get("/:id", (req, res) => userController.getById(req, res));
router.put("/:id", (0, AuthMiddleware_1.roleMiddleware)([enums_1.UserRole.Admin]), (req, res) => userController.update(req, res));
exports.default = router;
//# sourceMappingURL=UserRoutes.js.map