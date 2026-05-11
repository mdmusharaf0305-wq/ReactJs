import React from "react";
import Greet from "./components/Greet";
import Welcome from "./components/Welcome";
import Fragments from "./components/Fragments";    
import AnimeList from "./pages/AnimeList";
import "./App.css";

function App() {
    return (
        <div>
            <Greet />
            <Welcome />
            <Fragments />
            <AnimeList />
        </div>
    );
}

export default App;
