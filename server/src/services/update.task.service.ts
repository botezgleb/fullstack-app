import Task from "../models/task.model";

export const updateTask = async (task_id: number, new_title: string, new_description: string, user_id: number) => {
    const task = await Task.findOne({ 
        where: {
            id: task_id,
            user_id: user_id
        }
    });
    
    if (!task) {
        throw new Error("Такой задачи не существует");
    }
    
    if (new_title !== undefined) {
        task.title = new_title;
    }
    
    if (!new_description) {
        task.description = new_description;
    }

    task.title = new_title;
    task.description = new_description;
    
    await task.save();
    
    return task;
}