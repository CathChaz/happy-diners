function CTASection(props) {
    return (
        <div style={{ padding: "40px", textAlign: "center", backgroundColor: "#32CD32", color: "white" }}>
            <h2>{props.heading}</h2>
            <p>{props.text}</p>
            <button style={{ padding: "10px 20px", backgroundColor: "#FF6347", color: "white", border: "none", cursor: "pointer" }}>
                {props.buttonText}
            </button>
        </div>
    );
}
export default CTASection;