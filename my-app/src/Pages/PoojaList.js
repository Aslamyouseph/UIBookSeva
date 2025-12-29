import React from "react";
import Footer from "../components/Footer";
import MobileFooter from "../components/MobileFooter";
import PoojaListt from "../components/Pooja/PoojaList";

function PoojaList() {
  return (
    <div>
      <PoojaListt />
      <MobileFooter />
      <br />
      <Footer />
    </div>
  );
}

export default PoojaList;
