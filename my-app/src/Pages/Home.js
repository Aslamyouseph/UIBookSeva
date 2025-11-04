import React from "react";
import MobileFooter from "../components/MobileFooter";
import Banner from "../components/Banner";
import FlotingIcone from "../components/FlotingIcone";
import Services from "../components/Services";
import SearchBar from "../components/SearchBar";
import Footer from "../components/Footer";
function Home() {
  return (
    <div>
      <MobileFooter />
      <Banner />
      <SearchBar />
      <FlotingIcone />
      <Services />

      <br />
      <br />
      <Footer />
    </div>
  );
}

export default Home;
