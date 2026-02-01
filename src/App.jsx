import "./App.css";
import About from "./Components/About/About";
import Benifits from "./Components/Benifits/Benifits";
import Categories from "./Components/Categories/Categories";
import Contact from "./Components/Contact/Contact";
import Footer from "./Components/Footer/Footer";
import Hero from "./components/Hero/Hero";
import Navbar from "./Components/Navbar/Navbar";
import Title from "./Components/Title/Title";

function App() {
  return (
    <div>
      <Navbar />
      <Hero />
      <Title
        title="Offers of Ride"
        subTitle="Choose from multiple ride options to match your budget and comfort."
      />
      <Categories />
      <Title
        title="Ride Benefits"
        subTitle="Choose the perfect ride for your comfort, budget, and convenience."
      />
      <Benifits />
      <Title
        title="About Us"
        subTitle="Learn more about who we are, what we do, and why riders trust us."
      />
      <About />
      <Title
        title="Contact Us"
        subTitle="Get in touch with us — we're here to help and answer any questions you may have."
      />
      <Contact />
      <Footer />
    </div>
  );
}

export default App;
