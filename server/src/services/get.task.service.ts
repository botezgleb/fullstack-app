import User from "../models/user.model";
import Task from "../models/task.model";

export const getTasks = async (user_id: number) => {
    const user = await User.findByPk(user_id, {
        include: [
            {
                model: Task,
                as: 'tasks',
            }
        ]
    });
    
    if (!user) {
        throw new Error("Пользователь не найден");
    }

    return user.tasks;
}