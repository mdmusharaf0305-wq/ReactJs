import { useState, useContext } from "react";
import UserContext from "./UserContext";

export default function LoginForm() {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [errors, setErrors] = useState({});

  const { user } = useContext(UserContext);   // ← destructure

  function validate() {
    const newErrors = {};

    if (!username.trim()) {
      newErrors.username = "Username or email is required";
    }

    if (!password.trim()) {
      newErrors.password = "Password is required";
    } else if (password.length < 8) {
      newErrors.password = "Password must be at least 8 characters";
    }

    return newErrors;
  }

  function handleSubmit(event) {
    event.preventDefault();

    const foundErrors = validate();

    if (Object.keys(foundErrors).length > 0) {
      setErrors(foundErrors);
      return;
    }

    setErrors({});

    const isUsernameMatch = username.trim().toLowerCase() === user.name.trim().toLowerCase();
    const isEmailMatch = username.trim().toLowerCase() === user.email.trim().toLowerCase();
    const isPasswordMatch = password.trim() === user.password.trim();

    if ((isUsernameMatch || isEmailMatch) && isPasswordMatch) {
      alert(`Welcome ${user.name}! You are logged in.`);
    } else {
      alert("Invalid credentials!");
    }
  }

  return (
    <form onSubmit={handleSubmit}>
      <h2>Login Form</h2>

      <input
        type="text"
        placeholder="Enter Username or Email"
        value={username}
        onChange={(e) => setUsername(e.target.value)}
      />
      {errors.username && <p style={{ color: "red" }}>{errors.username}</p>}

      <br /><br />

      <input
        type="password"
        placeholder="Enter Password (min 8 chars)"
        value={password}
        onChange={(e) => setPassword(e.target.value)}
      />
      {errors.password && <p style={{ color: "red" }}>{errors.password}</p>}

      <br /><br />

      <button type="submit">Login</button>
    </form>
  );
}