import { useContext } from "react";
import UserContext from "./UserContext";
import ThemeContext from "./ThemeContext";
import { useState } from "react";        // ← add theme too

function GrandChildComponent() {

    const { user, setUser } = useContext(UserContext);   // ← destructure
    const { theme, toggleTheme } = useContext(ThemeContext);

    const [newCity, setNewCity] = useState("");          // ← to update city

    function handleAddressUpdate() {
        if (!newCity.trim()) return;
        setUser({
            ...user,
            address: {
                ...user.address,          // ← spread existing address
                city: newCity             // ← only update city
            }
        });
        setNewCity("");
    }

    return (
        <div style={{
            border: theme === "dark" ? "1px solid yellow" : "1px solid blue",
            padding: "10px",
            margin: "10px"
        }}>
            <h4>Grand Child Component</h4>
            <p>Name: {user.name}</p>
            <p>Email: {user.email}</p>

            <p>
                Address: {user.address.line1}, <br />
                {user.address.line2}, <br />
                {user.address.city}, <br />
                {user.address.state}, <br />
                {user.address.zip}, <br />
                {user.address.country}
            </p>

            {/* update city */}
            <input
                type="text"
                placeholder="Enter new city"
                value={newCity}
                onChange={(e) => setNewCity(e.target.value)}
            />
            <button onClick={handleAddressUpdate}>Update City</button>

            <button onClick={toggleTheme}>
                Toggle Theme from GrandChild
            </button>
        </div>
    )
}

export default GrandChildComponent;