import React, { useState, useEffect } from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Firstpage from "./assets/Heropage/Firstpage";
import Login from "./assets/Loginpage/Login";
import Singup from "./assets/Loginpage/Singup";
import ForgotPassword from "./assets/Loginpage/ForgotPassword";
import Just from "./assets/Heropage/Just";
import Allbooks from "./assets/Heropage/Allbooks";
import BookDetails from "./assets/Heropage/BookDetails";
import Cart from "./assets/Heropage/Cart";
import Profile from "./assets/Heropage/Profile";
import Contact from "./assets/Heropage/Contact";
import AboutUs from "./assets/Heropage/AboutUs";
import HomePage from "./assets/Heropage/HomePage";
import AdminPage from "./assets/Admin/AdminPage";

const App = () => {
  const [cart, setCart] = useState([]);
  const [favorites, setFavorites] = useState([]);
  const [selectedBook, setSelectedBook] = useState(null);

  useEffect(() => {
    if (localStorage.getItem("darkMode") === "true") {
      document.documentElement.classList.add("dark");
    } else {
      document.documentElement.classList.remove("dark");
    }
  }, []);

  return (
    <div className="w-full overflow-x-hidden">
    <Router>
      <Routes>

        <Route path="/" element={<Firstpage />} />
        <Route path="/login" element={<Login />} />
        <Route path="/singup" element={<Singup />} />
        <Route path="/forgot-password" element={<ForgotPassword />} />

   <Route path="/Admin" element={<AdminPage />} />
        <Route element={<Just />}>

          <Route path="/home" element={<HomePage />} />

          <Route
            path="/allbooks"
            element={<Allbooks setSelectedBook={setSelectedBook} />}
          />

          <Route
            path="/BookDetails"
            element={
              <BookDetails
                cart={cart}
                setCart={setCart}
                favorites={favorites}
                setFavorites={setFavorites}
              />
            }
          />

          <Route
            path="/cart"
            element={<Cart cart={cart} setCart={setCart} />}
          />

          <Route path="/profile" element={<Profile />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/aboutus" element={<AboutUs />} />

        </Route>

      </Routes>
    </Router>
    </div>
  );
};

export default App;
