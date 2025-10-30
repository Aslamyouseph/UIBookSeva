import React from "react";
import Header from "../components/Header";
import Banner from "../components/Banner";
import FlotingIcone from "../components/FlotingIcone";
import Events from "../components/Events";
import Services from "../components/Services";
import WhyChooseUs from "../components/WhyChooseUs";
import Footer from "../components/Footer";
function Home() {
  return (
    <div>
      <Header />
      <Banner />
      <FlotingIcone />
      <Services />
      <Events />
      <WhyChooseUs />
      <Footer />
    </div>
  );
}

export default Home;
