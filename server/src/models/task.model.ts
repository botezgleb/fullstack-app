import { DataTypes, Model } from "sequelize";
import sequelize from "../db";

interface TaskAttributes {
    id: number;
    title: string;
    description: string;
    user_id: number;
    completed: boolean;
}

interface TaskCreationAttributes {
    title: string;
    description: string;
    user_id: number;
}

class Task extends Model<TaskAttributes, TaskCreationAttributes> implements TaskAttributes {
    public id!: number;
    public title!: string;
    public description!: string;
    public user_id!: number;
    public completed!: boolean;
}

Task.init(
    {
        id: {
            type: DataTypes.INTEGER,
            autoIncrement: true,
            primaryKey: true,
        },
        title: {
            type: DataTypes.STRING,
            defaultValue: 'Задача',
        },
        description: {
            type: DataTypes.STRING,
        },
        user_id: {
            type: DataTypes.INTEGER,
            allowNull: false,
            references: {
                model: 'users',
                key: 'id'
            },
            onDelete: 'CASCADE'
        },
        completed: {
            type: DataTypes.BOOLEAN,
            defaultValue: false,
        }
    },
    {
        sequelize,
        tableName: "tasks",
        timestamps: true
    }
);

export default Task;