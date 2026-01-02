import { DataTypes, Model } from "sequelize";
import sequelize from "../db";
import { Roles } from "../consts";
import Task from "./task.model";

interface UserAttributes {
    id: number;
    username: string;
    email: string;
    hashed_password: string;
    role: Roles;
}

interface UserCreationAttributes {
    username: string;
    email: string;
    hashed_password: string;
}

class User extends Model<UserAttributes, UserCreationAttributes> implements UserAttributes {
    public id!: number;
    public username!: string;
    public email!: string;
    public hashed_password!: string;
    public role!: Roles;
    public tasks?: Task[];
}

User.init(
    {
        id: {
            type: DataTypes.INTEGER,
            autoIncrement: true,
            primaryKey: true,
        },
        username: {
            type: DataTypes.STRING,
            allowNull: false,
        },
        email: {
            type: DataTypes.STRING,
            allowNull: false,
            unique: true,
        },
        hashed_password: {
            type: DataTypes.STRING,
            allowNull: false,
        },
        role: {
            type: DataTypes.ENUM(...Object.values(Roles)),
            allowNull: false,
            defaultValue: Roles.USER,
        }
    },
    {
        sequelize,
        tableName: "users",
        timestamps: true
    }
)

export default User;