import React from "react";
import MobileFooter from "../components/MobileFooter";
import TempleList from "../components/Temples/TempleList";
import Footer from "../components/Footer";

function Tempels() {
  return (
    <div>
      <TempleList />
      <MobileFooter />
      <br />
      <Footer />
    </div>
  );
}

export default Tempels;
