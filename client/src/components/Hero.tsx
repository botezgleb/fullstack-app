import { useNavigate } from "react-router-dom";

const Hero = () => {
    const navigate = useNavigate();

    const handleClick = () => {
        navigate('/tasks');
    }

    return (
        <div className="hero">
            <h1>taskey</h1>
            <p>Напомним вам о важном</p>
            <button onClick={handleClick}>
                Записать
            </button>
        </div>
    )
}

export default Hero;