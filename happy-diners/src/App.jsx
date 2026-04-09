import Navbar from "./Components/navbar";
import Hero from "./Components/Hero";
import FeaturesSection from "./Components/FeaturesSection";
import TestimonialsSection from "./Components/TestimonialsSection";
import CTASection from "./Components/CTASection";
import Footer from "./Components/Footer";

function App() {
  return (
    <div>
      <Navbar />

      <Hero
        title="Delicious Meals, Happy Moments"
        description="Enjoy tasty meals anytime with Happy Diners."
        buttonText="Order Now"
      />

      <FeaturesSection />
      <TestimonialsSection />

      <CTASection
        heading="Ready to eat?"
        text="Order your favorite meals today."
        buttonText="Get Started"
      />

      <Footer />
    </div>
  );
}

export default App;