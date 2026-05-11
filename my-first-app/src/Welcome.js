function Welcome(props) {
    const isLoggedIn = true;
    return (
        <div>
            {/* This is a conditional rendering and taking props from App.js*/}
            {isLoggedIn ? <h1>Welcome Back {props.name}</h1> : <h1>Please Login</h1>}
        </div>
    )
}

export default Welcome;