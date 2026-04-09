import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import FeaturesSection from "./components/FeaturesSection";
import TestimonialsSection from "./components/TestimonialsSection";
import CTASection from "./components/CTASection";
import Footer from "./components/Footer";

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