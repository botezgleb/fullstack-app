import User from "./user.model";
import Task from "./task.model";

export const initModels = () => {
    User.hasMany(Task, {
        foreignKey: 'user_id',
        as: 'tasks',
        onDelete: 'CASCADE',
        onUpdate: 'CASCADE'
    });

    Task.belongsTo(User, {
        foreignKey: 'user_id',
        as: 'user'
    });
}