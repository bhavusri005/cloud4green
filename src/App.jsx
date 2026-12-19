
import { BrowserRouter, Routes, Route } from "react-router-dom";
import ScrollToTop from "@/components/layout/ScrollToTop";
import RouteSeo from "@/components/layout/RouteSeo";
import Enterprise from "@/pages/Enterprise";
import Individual from "@/pages/Individual";
import Notfound from "@/pages/NotFound";
import Home from "./pages/Home";
import Contact from "@/pages/Contact";
import EnterpriseLabs from "@/pages/products/EnterpriseLabs";
import ELearning from "@/pages/products/ELearning";
import Certifications from "@/pages/products/Certifications";
import EnterpriseTraining from "@/pages/products/EnterpriseTraining";
import Automation from "@/pages/services/Automation";
import Consulting from "@/pages/services/Consulting";
import CustomerStories from "@/pages/CustomerStories";
import WhatsNew from "@/pages/WhatsNew";
import About from "@/pages/About";

function App() {
  return (
    <BrowserRouter>
      <ScrollToTop />
      <RouteSeo />

      <Routes>
        <Route
          path="/"
          element={
            <div
              style={{
                minHeight: "100vh",
                background:
                  "linear-gradient(135deg, #0B1120 0%, #171B3D 50%, #30205A 100%)",
              }}
            >
              <Home />
            </div>
          }
        />

        <Route path="/enterprise" element={<Enterprise />} />
        <Route path="/individual" element={<Individual />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/about" element={<About />} />

        <Route
          path="/products/enterprise-labs"
          element={<EnterpriseLabs />}
        />
        <Route path="/products/e-learning" element={<ELearning />} />
        <Route
          path="/products/certifications"
          element={<Certifications />}
        />
        <Route
          path="/products/enterprise-training"
          element={<EnterpriseTraining />}
        />

        <Route path="/services/automation" element={<Automation />} />
        <Route path="/services/consulting" element={<Consulting />} />

        <Route path="/customers" element={<CustomerStories />} />
        <Route path="/whats-new" element={<WhatsNew />} />

        <Route path="*" element={<Notfound />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
