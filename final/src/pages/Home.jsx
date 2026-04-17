import React, { useState, useEffect, useCallback, useContext } from "react";
import { CarContext } from "../context/CarContext";

export default function Home() {
  const [cars, setCars] = useState([]);
  const { dispatch } = useContext(CarContext);
  useEffect(() => {
    const fakeApiData = [
      { id: 101, model: "Tesla Model 3", price: "$40,000", img: "https://images.pexels.com/photos/3729464/pexels-photo-3729464.jpeg?auto=compress&cs=tinysrgb&w=400" },
      { id: 102, model: "BMW M5", price: "$110,000", img: "https://images.pexels.com/photos/707046/pexels-photo-707046.jpeg?auto=compress&cs=tinysrgb&w=400" },
      { id: 103, model: "Porsche 911", price: "$120,000", img: "https://images.pexels.com/photos/1035108/pexels-photo-1035108.jpeg?auto=compress&cs=tinysrgb&w=400" }
    ];
    setCars(fakeApiData);
  }, []);
  const addToFav = useCallback(() => {
    dispatch({ type: "ADD_FAVORITE" });
    alert("Car added to your wishlist!");
  }, [dispatch]);

  return (
    <div className="page">
      <h1>Welcome to CarZone</h1>
      <div className="car-container" style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'center' }}>
        {cars.map((car) => (
          <div key={car.id} className="section" style={{ width: '250px' }}>
            <img src={car.img} alt={car.model} style={{ width: "100%", borderRadius: "8px" }} />
            <h3>{car.model}</h3>
            <p>Starting at {car.price}</p>
            <button className="fav-btn" onClick={addToFav}>Add to Favorites</button>
          </div>
        ))}
      </div>
    </div>
  );
}