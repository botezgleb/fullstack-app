import { Request, Response } from "express";
import { register as registerService } from "../services/auth.service"
import { login as loginService } from "../services/login.service";

export const register = async (req: Request, res: Response) => {
    try {
        const { username, email, password } = req.body;
        const result = await registerService(username, email, password);
        return res.json(result);
    } catch (error) {
        return res.status(400).json({ message: (error as Error).message });
    }
} 

export const login = async (req: Request, res: Response) => {
    try {
        const { email, password } = req.body;

        const result = await loginService(email, password);
        return res.json(result)
    } catch (error) {
        return res.status(400).json({ message: (error as Error).message });
    }    
}