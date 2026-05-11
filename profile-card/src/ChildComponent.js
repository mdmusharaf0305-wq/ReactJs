import { useContext, useState } from "react";
import UserContext from "./UserContext";
import ThemeContext from "./ThemeContext";        // ← missing import
import GrandChildComponent from "./GrandChildComponent";

function ChildComponent() {

    const { user, setUser } = useContext(UserContext);
    const { theme, toggleTheme } = useContext(ThemeContext);

    const [newName, setNewName] = useState("");   // ← for update input
    const [newEmail, setNewEmail] = useState("");   // ← for update input

    function handleUpdate() {
        setUser({
            ...user,
            name: newName.trim() ? newName.trim() : user.name,
            email: newEmail.trim() ? newEmail.trim() : user.email
        })
        setNewName("")
        setNewEmail("")
    }

    return (
        <div style={{
            border: theme === "dark" ? "1px solid #fff" : "1px solid #000",
            padding: "10px",
            margin: "10px"
        }}>
            <h3>Child Component</h3>
            <p>Name: {user.name}</p>
            <p>Email: {user.email}</p>
            <p>Age: {user.age}</p>
            <p>Gender: {user.gender}</p>

            {/* update name section */}
            <input
                type="text"
                placeholder="Enter new name"
                value={newName}
                onChange={(e) => setNewName(e.target.value)}
            />
            <br />
            <input
                type="email"
                placeholder="Enter new email"
                value={newEmail}
                onChange={(e) => setNewEmail(e.target.value)}
            />
            <br />
            <button onClick={handleUpdate}>Update Name/Email</button>

            <GrandChildComponent />
        </div>
    )
}

export default ChildComponent;