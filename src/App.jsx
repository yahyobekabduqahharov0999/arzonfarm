import Navbar from "./components/Navbar";
import Home from "./pages/Home";
import Footer from "./components/Footer";
import Drugs from "./pages/Drugs";
import Pharmacy from "./pages/Pharmacy";
import Help from "./pages/Help";
import Auth from "./pages/Auth";
import Register from "./pages/Register";
import Profile from "./pages/Profile";
import Cart from "./pages/Cart";
import Promotions from "./pages/Promotions";
import { Routes, Route } from "react-router-dom";
import { AuthProvider } from "./context/AuthContext";
import "./responsive-fixes.css";

function App() {
  return (
    <AuthProvider>
      <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/drugs" element={<Drugs />} />
        <Route path="/pharmacy" element={<Pharmacy />} />
        <Route path="/help" element={<Help />} />
        <Route path="/login" element={<Auth />} />
        <Route path="/register" element={<Register />} />
        <Route path="/profile" element={<Profile />} />
        <Route path="/cart" element={<Cart />} />
        <Route path="/promotions" element={<Promotions />} />
      </Routes>
      <Footer />
    </AuthProvider>
  );
}

export default App;
