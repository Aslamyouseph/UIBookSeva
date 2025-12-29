import React from "react";
import Footer from "../components/Footer";
import MobileFooter from "../components/MobileFooter";
import Payments from "../components/Payment/Payments";
function payment() {
  return (
    <div>
      <Payments />
      <MobileFooter />
    </div>
  );
}

export default payment;
