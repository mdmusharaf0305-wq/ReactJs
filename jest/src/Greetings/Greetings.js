

function Greetings(props) {
    return (
        <>
            <h1>Hello {props.name}</h1>
            <button onClick={props.onClick}>Greet</button>
        </>
    );
}

export default Greetings;
