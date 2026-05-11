function Names() {
    const names = ["Rahul", "Sachin", "Amit"];
    return (
        <ul>
            {
                names.map((name, index) => {
                    return <li key={index}>{name}</li>
                })
            }
        </ul>
    )
}

export default Names;