import React from "react";
import { Link, Outlet } from "react-router-dom";

export default function Services() {
  return (
    <div className="page">
      <h1>Services</h1>
      <p>Select a service to see details:</p>
      
      <div className="head1">
        <Link className="head" to="sales" style={{border: '1px solid aqua', padding: '5px'}}>Sales Details</Link>
        <Link className="head" to="repair" style={{border: '1px solid aqua', padding: '5px'}}>Repair Details</Link>
      </div>
      <div style={{ marginTop: "30px" }}>
        <Outlet />
      </div>
    </div>
  );
}