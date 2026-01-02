import { useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../api/axios";
import { Link } from "react-router-dom";
import '../css/Login.css'
import { useAuth } from "../context/AuthContext";

const Login = () => {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState<string | null>(null);

    const navigate = useNavigate();

    const { login } = useAuth();

    const handleClick = async () => {
        try {
            setLoading(true);
            setError(null);
            const response = await api.post('/auth/login', { email, password });
            const { token, id, email: userEmail, username } = response.data;
            login(token);
            console.log("Пользователь авторизован:", { id, userEmail, username });
            console.log(response.data);
            navigate('/tasks', { replace: true });
        } catch (error: any) {
            setError(error.response.data.message || error.message);
        } finally {
            setLoading(false);
        }
    }

    return (
        <div className="login">
            <div className="login-container">
                <h1>Авторизация</h1>
                <input
                    type="email"
                    placeholder="Введите email"
                    onChange={(e) => setEmail(e.target.value)}
                    />
                <input
                    type="password"
                    placeholder="Введите пароль"
                    onChange={(e) => setPassword(e.target.value)}
                    />
                <button onClick={handleClick} disabled={loading}>
                    {loading ? 'Загрузка...' : 'Войти'}
                </button>
                <p>Нет аккаунта? <span><Link to='/register'>Зарегистрируйтесь!</Link></span></p>
                
            </div>
            {loading && (
                <h1>Загрузка...</h1>
            )}
        
            {error && (
                <h1>Ошибка: {error}</h1>
            )}

        </div>
    )

}

export default Login;