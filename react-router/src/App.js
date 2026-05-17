import logo from './logo.svg';
import './App.css';
import { Routes, Route, NavLink, useNavigate } from 'react-router-dom';
import { Home } from './Home';
import { About } from './About';
import { Profile } from './Profile';
import { Settings } from './Settings';
import User from './User';

function App() {
  const navigate = useNavigate();
  const userId = 20;

  const handleLogin = () => {
    navigate(`/user/${userId}`);
  };


  return (
    <div className="flex flex-col gap-5 items-center">
       <nav className='flex gap-2'>
        <NavLink className="text:center rounded-lg text-white p-1 m-2 bg-zinc-800 cursor-pointer" to="/" >
          Home
        </NavLink>
        <NavLink className="text:center rounded-lg text-white p-1 m-2 bg-zinc-800 cursor-pointer" to="/about" >
          About
        </NavLink>
        <NavLink className="text:center rounded-lg text-white p-1 m-2 bg-zinc-800 cursor-pointer" to={`/user/${userId}`} >
          User
        </NavLink>
      </nav>

      <Routes>
        <Route path='/' element={<Home />} />
        <Route path='/about' element={<About />} />
        <Route path='/user/:id' element={<User />}>
          <Route path='profile' element={<Profile />} />
          <Route path='settings' element={<Settings />} />
        </Route>
       </Routes>
       <button className='text:center rounded-lg text-white px-3 bg-zinc-800 cursor-pointer' onClick={handleLogin}>Login</button>
    </div>
  );
}

export default App


