import "./styles.css";
import "./tailwind.css";
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { One440WDefault } from "./One440WDefault/One440WDefault";
import Footer from "./components/Footer";
import CookiesPolicy from "./pages/CookiesPolicy";
import TermsConditions from "./pages/TermsConditions";
import PrivacyPolicy from "./pages/PrivacyPolicy";
import Contact from "./pages/Contact";
import BookDemo from "./pages/BookDemo";

export default function App() {
  return (
    <Router>
      <div>
        <Routes>
          <Route path="/" element={<One440WDefault />} />
          <Route path="/cookies" element={<CookiesPolicy />} />
          <Route path="/terms" element={<TermsConditions />} />
          <Route path="/privacy" element={<PrivacyPolicy />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/book-demo" element={<BookDemo />} />
        </Routes>
        <Footer />
      </div>
    </Router>
  );
}
