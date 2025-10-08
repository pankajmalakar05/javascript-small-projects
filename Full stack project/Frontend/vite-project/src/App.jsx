import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Header from "./assets/Header";
import Footer from "./assets/Footer";
import Home from "./Components/Home";
import Blog from "./Components/Blog";
import Cart from "./Components/Cart";
import Contact from "./Components/Contact";
import About from "./Components/About";
import Shop from "./Components/Shop";
import Sproduct from "./Components/Sproduct";
import "./App.css";

function App() {
  return (
    <Router>
      <Header />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/blog" element={<Blog />} />
        <Route path="/cart" element={<Cart />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/about" element={<About />} />
        <Route path="/shop" element={<Shop />} />
        <Route path="/sproduct" element={<Sproduct />} />
      </Routes>
      <Footer />
    </Router>
  );
}

export default App;
