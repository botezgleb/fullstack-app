import { Request, Response } from "express";
import { createTask as createTaskService } from "../services/add.task.service";
import { getTasks as getTasksService } from "../services/get.task.service";
import { updateTask as updateTaskService } from "../services/update.task.service";
import { deleteTask as deleteTaskService } from "../services/delete.task.service";
import { toggleCompleted as toggleCompletedService } from "../services/toggleCompleted.task.service";

export const getTasks = async (req: Request, res: Response) => {
    try {
        if (!req.user) {
            return res.status(401).json({ message: "Не авторизован" });
        }
        const user_id = req.user?.id as number;
        const result = await getTasksService(user_id);
        return res.json(result);
    } catch (error) {
        return res.status(400).json({ message: (error as Error).message });
    }
}

export const createTask = async (req: Request, res: Response) => {
    try {
        if (!req.user) {
            return res.status(401).json({ message: "Не авторизован" });
        }
        const { title, description } = req.body;
        const user_id = req.user?.id as number;
        const result = await createTaskService(title, description, user_id);
        return res.json(result);
    } catch (error) {
        return res.status(400).json({ message: (error as Error).message });
    }
}

export const updateTask = async (req: Request, res: Response) => {
    try {
        if (!req.user) {
            return res.status(401).json({ message: "Не авторизован" });
        }
        const task_id = Number(req.params.id);
        const { new_title, new_description } = req.body;
        const user_id = req.user?.id as number;
        const result = await updateTaskService(task_id, new_title, new_description, user_id);
        return res.json(result);
    } catch (error) {
        return res.status(400).json({ message: (error as Error).message });
    }
}

export const deleteTask = async (req: Request, res: Response) => {
    try {
        if (!req.user) {
            return res.status(401).json({ message: "Не авторизован" });
        }
        const user_id = req.user.id as number;
        const task_id = Number(req.params.id);
        const result = await deleteTaskService(task_id, user_id);
        return res.json(result);
    } catch (error) {
        return res.status(400).json({ message: (error as Error).message });
    }
}

export const toggleCompleted = async (req: Request, res: Response) => {
    try {
        if (!req.user) {
            return res.status(401).json({ message: "Не авторизован" });
        }
        const user_id = req.user.id as number;
        const task_id = Number(req.params.id);
        if (isNaN(task_id)) {
            return res.status(401).json({ message: "Некорректный ID задачи" })
        }
        const result = await toggleCompletedService(user_id, task_id);
        return res.json(result);
    } catch (error) {
        return res.status(400).json({ message: (error as Error).message });
    }
}