function FeatureCard(props) {
    return (
        <div style={{ border: "1px solid #ccc", borderRadius: "8px", padding: "20px", margin: "10px", backgroundColor: "#FFF8DC" }}>
            <h3>{props.title}</h3>
            <p>{props.description}</p>
        </div>
    );
}
export default FeatureCard;