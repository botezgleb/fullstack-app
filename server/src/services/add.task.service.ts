import Task from "../models/task.model";

export const createTask = async (title: string, description: string, user_id: number) => {
    if (!title) {
        throw new Error("Введите заголовок задачи");
    }
    const newTask = await Task.create({
        title,
        description,
        user_id
    });

    return {
        id: newTask.id,
        title: newTask.title,
        description: newTask.description,
        user_id: newTask.user_id
    }
}