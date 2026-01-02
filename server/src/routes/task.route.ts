import { Router } from "express";
import { getTasks, createTask, updateTask, deleteTask, toggleCompleted } from "../controllers/task.controller";
import { authMiddleware } from "../middlewares/auth.middleware";

const router = Router();

router.get('/', authMiddleware, getTasks);
router.post('/add', authMiddleware, createTask);
router.put('/update/:id', authMiddleware, updateTask);
router.delete('/delete/:id', authMiddleware, deleteTask);
router.patch('/:id/toggle', authMiddleware, toggleCompleted);

export default router;