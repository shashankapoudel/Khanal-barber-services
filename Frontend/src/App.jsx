import { BrowserRouter, Route, Routes } from "react-router-dom";
import "./App.css";
import Header from "./Components/header";
import HomePage from "./Pages/HomePage";
import Footer from "./Components/Footer";
import ContactPage from "./Pages/ContactPage";
import ServicePage from "./Pages/ServicePage";
import About from "./Pages/AboutPage";
import ScrollToTop from "./Components/ScrollToTop";

function App() {
  return (
    <div className="relative min-h-screen">
      <BrowserRouter>
        <ScrollToTop />
        <Header />
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/services" element={<ServicePage />} />
          <Route path="/contact" element={<ContactPage />} />
          <Route path="/about" element={<About />} />
        </Routes>
        <Footer />
      </BrowserRouter>
    </div>
  );
}

export default App;
