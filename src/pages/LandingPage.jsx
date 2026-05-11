import { useEffect, useState } from "react";
import Navigation from "../components/Navigation";
import Hero from "../components/Hero";
import About from "../components/About";
import Gallery from "../components/Gallery";
import Amenities from "../components/Amenities";
import ReviewsPolicies from "../components/ReviewsPolicies";
import ReservationForm from "../components/ReservationForm";
import LocationContact from "../components/LocationContact";
import Footer from "../components/Footer";

export default function LandingPage() {
  const [, setMounted] = useState(false);
  useEffect(() => {
    setMounted(true);
  }, []);

  return (
    <main data-testid="landing-page" className="bg-background text-foreground">
      <Navigation />
      <Hero />
      <About />
      <Gallery />
      <Amenities />
      <ReviewsPolicies />
      <ReservationForm />
      <LocationContact />
      <Footer />
    </main>
  );
}
