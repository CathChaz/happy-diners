function Hero(props) {
    return (
        <div style={{ padding: "60px", textAlign: "center", backgroundColor: "#FFD700", color: "#333" }}>
            <h1>{props.title}</h1>
            <p>{props.description}</p>
            <button style={{ padding: "10px 20px", backgroundColor: "#FF6347", color: "white", border: "none", cursor: "pointer" }}>
                {props.buttonText}
            </button>
        </div>
    );
}
export default Hero;
