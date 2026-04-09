import FeatureCard from "./FeatureCard";

function FeaturesSection() {
    return (
        <div style={{ padding: "40px", textAlign: "center", backgroundColor: "#F0F8FF" }}>
            <h2>Our Features</h2>
            <div style={{ display: "flex", justifyContent: "center" }}>
                <FeatureCard title="Fast Delivery" description="Your food arrives quickly and fresh." />
                <FeatureCard title="Great Taste" description="Meals that keep you coming back." />
                <FeatureCard title="Easy Ordering" description="Simple and stress-free ordering." />
            </div>
        </div>
    );
}
export default FeaturesSection;