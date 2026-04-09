import TestimonialCard from "./TestimonialCard";

function TestimonialsSection() {
    return (
        <div style={{ padding: "40px", textAlign: "center", backgroundColor: "#FFF0F5" }}>
            <h2>What Our Customers Say</h2>
            <div style={{ display: "flex", justifyContent: "center" }}>
                <TestimonialCard name="Ada" role="Customer" message="I love the food so much!" />
                <TestimonialCard name="Tunde" role="Food Lover" message="Always fresh and tasty." />
                <TestimonialCard name="Chioma" role="Regular" message="Best meals in town!" />
            </div>
        </div>
    );
}
export default TestimonialsSection;