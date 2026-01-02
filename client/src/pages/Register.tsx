import { useState } from "react";
import api from "../api/axios";
import { Link, useNavigate } from "react-router-dom";
import '../css/Login.css';
import { useAuth } from "../context/AuthContext";

const Register = () => {
    const [username, setUsername] = useState('');
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState<string | null>(null);

    const { login } = useAuth();
    const navigate = useNavigate();

    const handleClick = async () => {
        try {
            setLoading(true);
            setError(null);

            const response = await api.post('/auth/register', { username, email, password });

            const { token, id, email: userEmail, username_ } = response.data;

            login(token);
            console.log("Пользователь зарегистрирован:", { id, userEmail, username_ });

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
                <h1>Регистрация</h1>
                <input
                    type="text"
                    placeholder="Введите имя"
                    onChange={(e) => setUsername(e.target.value)}
                    />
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
                    {loading ? 'Загрузка...' : 'Зарегистрироваться'}
                </button>
                <p>Есть аккаунт? <span><Link to='/login'>Войдите!</Link></span></p>
                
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

export default Register;