function MyForm() {
    const handleChange = (event) => {
        console.log(event.target.value);
    }
    
    const handleSubmit = (event) => {
        event.preventDefault();
        console.log("Form Submitted");
    }
    return (
        <form onSubmit={handleSubmit}>
            <input type="text"placeholder="Enter Your Name" onChange={handleChange}/>
            <button type="submit">Submit</button>
        </form>
    )
}


export default MyForm;