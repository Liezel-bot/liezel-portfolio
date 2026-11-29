import { Routes, Route } from "react-router-dom";

import Navbar from "./components/Navbar";
import SideDots from "./components/SideDots";
import Home from "./components/Home";
import Projects from "./components/Projects";
import Contact from "./components/Contact";
import Footer from "./components/Footer";
import ProjectDetails from "./components/ProjectDetails";
import ScrollToHash from "./components/ui/ScrollToHash";
import Loader from "./components/ui/Loader";

import "./components/styles/global.css";

export default function App() {
  return (
    <>
      <Loader />
      <ScrollToHash />
      <Navbar />

      <Routes>
        <Route
          path="/"
          element={
            <>
              <SideDots />
              <main>
                <Home />
                <Projects />
                <Contact />
              </main>
            </>
          }
        />
        <Route
          path="/projects/:id"
          element={
            <main>
              <ProjectDetails />
            </main>
          }
        />
      </Routes>

      <Footer />
    </>
  );
}