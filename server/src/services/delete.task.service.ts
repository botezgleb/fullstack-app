import Task from "../models/task.model";

export const deleteTask = async (task_id: number, user_id: number) => {
    const task = await Task.findOne({
        where: {
            id: task_id,
            user_id: user_id,
        }
    });

    if (!task) {
        throw new Error("Такой задачи не существует");
    }

    await task.destroy();
    return "Задача удалена";
};