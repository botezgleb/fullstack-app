import './App.css'
import NavBar from './components/NavBar';
import AppRouter from './router/router';

function App() {
  return (
    <div className='wrapper'>
      <NavBar />
      <AppRouter />
    </div>
  )
}

export default App;
