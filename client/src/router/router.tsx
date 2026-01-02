import { Routes, Route } from "react-router-dom";
import ProtectedRoute from "./protectedRoute";
import PublicRoute from "./PublicRoute";
import Login from "../pages/Login";
import Register from "../pages/Register";
import Tasks from "../pages/Tasks";
import Hero from "../components/Hero";

const AppRouter = () => {
    return (
        <Routes>
            <Route 
                path="/"
                element={<Hero />} 
            />
            <Route 
                path="/login" 
                element={
                    <PublicRoute>
                        <Login />
                    </PublicRoute>} 
            />
            <Route 
                path="/register" 
                element={
                    <PublicRoute>
                        <Register />
                    </PublicRoute>} 
            />
            <Route 
                path="/tasks" 
                element={
                    <ProtectedRoute>
                        <Tasks />
                    </ProtectedRoute>} 
            />
        </Routes>
    )
}

export default AppRouter;