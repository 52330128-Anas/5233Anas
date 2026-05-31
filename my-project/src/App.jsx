import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import "../node_modules/bootstrap/dist/css/bootstrap.min.css";
import NavBar from "./components/NavBar";
import Home from "./pages/Home";
import Food from "./pages/Food";
import Drinks from "./pages/Drinks";
import Desserts from "./pages/Desserts";
import Hookah from "./pages/Hookah";
import Card from "./components/Card";



import "./App.css";
import Footer from "./components/Footer";
function App() {
  return (
    <Router>
      <NavBar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/Food" element={<Food />} />
        <Route path="/Drinks" element={<Drinks />} />
        <Route path="/Desserts" element={<Desserts />} />
        <Route path="/Hookah" element={<Hookah />} />
      </Routes>
      <Footer />
    </Router>
  );
}

export default App;
