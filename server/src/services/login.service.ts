import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";
import User from "../models/user.model";
import 'dotenv/config';

const secretKey = process.env.SECRET_KEY as string;

export const login = async (email: string, password: string) => {
    if (!secretKey) {
        throw new Error("JWT secret is not defined");
    }

    const user = await User.findOne({ where: { email } });

    if (!user) {
        throw new Error("Пользователь не найден")
    }

    const payload = { id: user.id, email: user.email, role: user.role }
    
    const isMatch = await bcrypt.compare(password, user.hashed_password);
    
    if (!isMatch) {
        throw new Error("Неверный пароль");
    }
    
    const token = jwt.sign(payload, secretKey, { expiresIn: '30d' });

    return {
        token,
        id: user.id,
        email: user.email,
        username: user.username
    };
}