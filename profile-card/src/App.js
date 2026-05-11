import logo from './logo.svg';
import './App.css';
import ProfileCard from "./ProfileCard";
import LoginForm from "./LoginForm";
import ParentComponent from "./ParentComponent";
import UserContext from "./UserContext";
import ThemeContext from "./ThemeContext";
import { useState } from "react";

function App() {

  const [user, setUser] = useState({
    name: "Musharraf",
    email: "Luffy@gmail.com",
    age: 25,
    gender: "Male",
    password: "luffy123",
    address: {
      line1: "123 Main St",
      line2: "Anytown, USA",
      city: "Karachi",
      state: "Sindh",
      zip: "123456",
      country: "Pakistan"
    }
  });

  const [theme, setTheme] = useState('light')

  function toggleTheme() {
    setTheme((prevTheme) => {
      return prevTheme === "light" ? "dark" : "light"
    })
  }

  return (
    <ThemeContext.Provider value={{ theme, toggleTheme }}>
      <UserContext.Provider value={{ user, setUser }}>
        <div className="App" style={{
          backgroundColor: theme === "dark" ? "#333" : "#fff",
          color: theme === "dark" ? "#fff" : "#000",
          minHeight: "100vh",
          padding: "20px"
        }}>
          <h1>App Component</h1>
          <button onClick={toggleTheme}>
            Switch to {theme === "light" ? "Dark" : "Light"} Mode
          </button>
          <ProfileCard
            imageurl="https://media.istockphoto.com/id/1097434144/photo/portrait-of-nice-handsome-well-groomed-attractive-cheerful-positive-cheery-guy-wearing.jpg?s=2048x2048&w=is&k=20&c=tkzW4qbEoR29Slh0Sx-vqiVgdbXdDQ5ZeFCxz0hn5Fk="
            name="Musharraf"
            age={25}
            description="Aspiring to be a Software Engineer and create useful and innovative solutions"
          />
          <LoginForm />
          <h1>App Component</h1>
          <ParentComponent />
        </div>
      </UserContext.Provider>
    </ThemeContext.Provider>
  );
}

export default App;
