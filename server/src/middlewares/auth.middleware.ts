import { Request, Response, NextFunction } from "express";
import jwt from "jsonwebtoken";
import "dotenv/config";

const secretKey = process.env.SECRET_KEY as string;

export const authMiddleware = (
    req: Request,
    res: Response,
    next: NextFunction
) => {
    try {
        if (!secretKey) {
            return res.status(500).json({ message: "JWT secret is not defined" });
        }

        const authHeader = req.headers.authorization;

        if (!authHeader) {
            return res.status(401).json({ message: "Нет токена" });
        }

        const [type, token] = authHeader.split(" ");

        if (type !== "Bearer" || !token) {
            return res.status(401).json({ message: "Неверный формат токена" });
        }

        const decoded = jwt.verify(token, secretKey);

        req.user = decoded as any;

        next()
    } catch (error) {
        return res.status(401).json({ message: "Токен не действителен" })
    }
}