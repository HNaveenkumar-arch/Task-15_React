import React, { useContext } from "react";
import { Link } from "react-router-dom";
import { CarContext } from "../context/CarContext";

export default function Navbar() {
  const { state } = useContext(CarContext);

  return (
    <div className="navbar">
      <h2>CarZone <span style={{fontSize: '14px', color: 'white'}}>❤ {state.favCount}</span></h2>
      <div className="head1">
        <Link className="head" to="/">Home</Link>
        <Link className="head" to="/about">About</Link>
        <Link className="head" to="/services">Services</Link>
        <Link className="head" to="/contact">Contact</Link>
        <Link className="head" to="/profile">Profile</Link>
      </div>
    </div>
  );
}