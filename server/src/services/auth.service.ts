import bcrypt from "bcrypt";
import User from "../models/user.model";
import jwt from 'jsonwebtoken';
import 'dotenv/config';

const secretKey = process.env.SECRET_KEY as string;

export const register = async (username: string, email: string, password: string) => {
    try {
        if (!secretKey) {
            throw new Error("JWT secret is not defined");
        }

        if (!email || !username || !password) {
            throw new Error(`Ошибка. Заполните все необходимые поля`)
        }

        const existingUser = await User.findOne({ where: { email } });

        if (existingUser) {
            throw new Error(`Пользователь с таким email уже существует.`);
        }

        const hashedPassword = await bcrypt.hash(password, 10);

        const newUser = await User.create({
            username,
            email,
            hashed_password: hashedPassword
        });

        const payload = { id: newUser.id, email: newUser.email, role: newUser.role }

        const token = jwt.sign(payload, secretKey, { expiresIn: '30d' });

        return { 
            token,
            id: newUser.id,
            email: newUser.email,
            username: newUser.username,
            message: "Вы успешно зарегистрировались!",
        }
    } catch (error) {
        throw new Error(`Ошибка при хэшировании пароля: ${(error as Error).message}`);
    }
}