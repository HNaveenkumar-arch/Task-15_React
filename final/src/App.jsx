import React, { useReducer } from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";

import Navbar from "./components/Navbar";
import Footer from "./components/Footer";

import Home from "./pages/Home";
import About from "./pages/About";
import Services from "./pages/Services";
import Contact from "./pages/Contact";
import Profile from "./pages/Profile";

import { CarContext } from "./context/CarContext";
import "./App.css";
const initialState = { favCount: 0 };
function reducer(state, action) {
  switch (action.type) {
    case "ADD_FAVORITE":
      return { favCount: state.favCount + 1 };
    default:
      return state;
  }
}

export default function App() {
  const [state, dispatch] = useReducer(reducer, initialState);

  return (
    <CarContext.Provider value={{ state, dispatch }}>
      <BrowserRouter>
        <Navbar />

        <div className="main">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/about" element={<About />} />
            
            
            <Route path="/services" element={<Services />}>
              <Route path="sales" element={<div className="oo">New Luxury Cars & Used Cars</div>} />
              <Route path="repair" element={<div className="oo">Engine Tuning & Body Painting</div>} />
            </Route>

            <Route path="/contact" element={<Contact />} />
            <Route path="/profile" element={<Profile />} />
          </Routes>
        </div>

        <Footer />
      </BrowserRouter>
    </CarContext.Provider>
  );
}