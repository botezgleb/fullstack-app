import Task from "../models/task.model";

export const toggleCompleted = async (user_id: number, task_id: number) => {
    const task = await Task.findOne({
        where: {
            id: task_id,
            user_id: user_id
        }
    });

    if (!task) {
        throw new Error("Задача не найдена");
    }

    task.completed = !task.completed;
    await task.save();
    return task;
}