import { Routes, Route, useLocation } from "react-router-dom";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import ScrollManager from "./components/ScrollManager";
import Home from "./pages/Home";
import CaseStudy from "./pages/CaseStudy";
import useScrollReveal from "./hooks/useScrollReveal";
import PageTransition from "./components/PageTransition";
import Certifications from "./pages/Certifications";
import Resume from "./pages/Resume";
import Cursor from "./components/Cursor";
export default function App() {
  const { pathname } = useLocation();
  useScrollReveal(pathname);

  return (
    <>
      <ScrollManager />
      <PageTransition />
      <Cursor />
      <Navbar />
      <main>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/projects/:id" element={<CaseStudy />} />
          <Route path="/certifications" element={<Certifications />} />
          <Route path="/resume" element={<Resume />} />
          <Route path="*" element={<Home />} />
        </Routes>
      </main>
      <Footer />
    </>
  );
}