import { Routes, Route } from "react-router-dom";
import Home from "./Pages/Home";
import ContactUS from "./Pages/ContactUS";
import AboutUs from "./Pages/AboutUs";
import SigninandLogin from "./Pages/SignIn&Login";
import PrivacyRefundPolicy from "./Pages/PrivacyRefundPolicy";
import RefundCancellationPolicy from "./Pages/RefundCancellationPolicy";
import TermsandConditions from "./Pages/TermsandConditions";
import Notifications from "./Pages/Notifications";

export default function App() {
  return (
    <div>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/contact" element={<ContactUS />} />
        <Route path="/AboutUs" element={<AboutUs />} />
        <Route path="/SigninandLogin" element={<SigninandLogin />} />
        <Route path="/PrivacyRefundPolicy" element={<PrivacyRefundPolicy />} />
        <Route
          path="/RefundCancellationPolicy"
          element={<RefundCancellationPolicy />}
        />
        <Route path="/TermsandConditions" element={<TermsandConditions />} />
        <Route path="/Notifications" element={<Notifications />} />
      </Routes>
    </div>
  );
}
