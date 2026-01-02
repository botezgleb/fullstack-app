import { Request, Response, NextFunction } from "express";
import { AllowedRoles } from "../consts";
import "dotenv/config";

export const roleMiddleware = (allowedRoles: AllowedRoles) => {
    return (req: Request, res: Response, next: NextFunction) => {
        try {
            if (!req.user) {
                return res.status(401).json({ message: "Нет данных о пользователе" });
            }

            if (allowedRoles.includes(req.user?.role)) {
                next();
            } else return res.status(403).json({ message: "Нет доступа" });    
        } catch (error) {
            return res.status(401).json({ message: "Токен не действителен" });
        }
    }
}