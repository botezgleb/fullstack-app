import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

const NavBar = () => {
    const { isAuth, logout } = useAuth();

    const navigate = useNavigate();

    const handleLogout = () => {
        logout();
        navigate("/login");
    };

    return (
        <div className="navbar">
            <Link to='/' className="logo">taskey</Link>
            <ul>
                {isAuth && (
                    <div>
                        <li>
                            <Link to='/tasks'>Задачи</Link>
                        </li>
                        <li>
                            <button onClick={handleLogout}>
                                Выйти
                            </button>
                        </li>
                    </div>
                )}
                {!isAuth && (
                    <div>
                        <li>
                            <Link to='/login'>Войти</Link>
                        </li>
                        <li>
                            <Link to='/register'>Зарегистрироваться</Link>
                        </li>
                    </div>
                )}
            </ul>
        </div>
    )
}

export default NavBar;