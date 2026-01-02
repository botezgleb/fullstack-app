import express from "express";
import dotenv from "dotenv";
import authRoutes from "./routes/auth.route";
import taskRoutes from "./routes/task.route";
import cors from "cors";

dotenv.config();

const app = express();

app.use(cors({
    origin: "http://localhost:5173",
    credentials: true,
}))

app.use(express.json());
app.use('/auth', authRoutes);
app.use('/tasks', taskRoutes);

app.get('/', (req, res) => {
    res.send("OK");
});

export default app;