import React from "react";


function Header({handleStart, handleReset, time, fastestTime}) {
    return (
        <>
            <h1>Match The Pair</h1>
            <h2> Current Time: {time}</h2>
            <h2> Fastest Time: {fastestTime !== null ? `${fastestTime} Seconds` : `N/A`}</h2>
            <button onClick={handleReset}>Reset</button>
            <button onClick={handleStart}>Start</button>
        </>
    );
}

export default Header