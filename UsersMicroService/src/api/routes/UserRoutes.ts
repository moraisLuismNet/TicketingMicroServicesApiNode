import { Router } from "express";
import { UserController } from "../controllers/UserController";
import { authMiddleware, roleMiddleware } from "../middlewares/AuthMiddleware";
import { UserRole } from "../../domain/enums";

const router = Router();
const userController = new UserController();

router.use(authMiddleware);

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
router.get("/", (req, res) => userController.getAll(req, res));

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
router.put("/:id", roleMiddleware([UserRole.Admin]), (req, res) => userController.update(req, res));

export default router;
