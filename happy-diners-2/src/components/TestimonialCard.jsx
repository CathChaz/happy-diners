function TestimonialCard(props) {
    return (
        <div style={{ border: "1px solid #ddd", padding: "15px", margin: "10px" }}>
            <p>"{props.message}"</p>
            <h4>{props.name}</h4>
            <small>{props.role}</small>
        </div>
    );
}

export default TestimonialCard;