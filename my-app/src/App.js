import { Routes, Route } from "react-router-dom";
import Home from "./Pages/Home";
import ContactUS from "./Pages/ContactUS";
import AboutUs from "./Pages/AboutUs";
import SigninandLogin from "./Pages/SignIn&Login";
import PrivacyRefundPolicy from "./Pages/PrivacyRefundPolicy";
import RefundCancellationPolicy from "./Pages/RefundCancellationPolicy";
import TermsandConditions from "./Pages/TermsandConditions";
import Notifications from "./Pages/Notifications";
import TempleList from "./Pages/TempleList";
import TempleDetails from "./Pages/TempleDetails";
import PoojaList from "./Pages/PoojaList";
import PoojaDetails from "./Pages/PoojaDetails";
import Payment from "./Pages/Payment";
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
        <Route path="/TempleList" element={<TempleList />} />
        <Route path="/TempleDetails" element={<TempleDetails />} />
        <Route path="/PoojaList" element={<PoojaList />} />
        <Route path="/PoojaDetails" element={<PoojaDetails />} />
        <Route path="/Payment" element={<Payment />} />
      </Routes>
    </div>
  );
}
