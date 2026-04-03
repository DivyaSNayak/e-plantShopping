import React from "react";
import { useDispatch, useSelector } from "react-redux";
import { addItem } from "./CartSlice";

export default function ProductList() {
  const dispatch = useDispatch();
  const cartItems = useSelector(state => state.cart.items);

  const plants = {
    Indoor: [
      { id: 1, name: "Snake Plant", price: 10, img: "https://via.placeholder.com/100" },
      { id: 2, name: "Peace Lily", price: 12, img: "https://via.placeholder.com/100" },
      { id: 3, name: "Spider Plant", price: 8, img: "https://via.placeholder.com/100" },
      { id: 4, name: "Aloe Vera", price: 9, img: "https://via.placeholder.com/100" },
      { id: 5, name: "Rubber Plant", price: 15, img: "https://via.placeholder.com/100" },
      { id: 6, name: "ZZ Plant", price: 14, img: "https://via.placeholder.com/100" }
    ],
    Outdoor: [
      { id: 7, name: "Rose", price: 7, img: "https://via.placeholder.com/100" },
      { id: 8, name: "Tulip", price: 6, img: "https://via.placeholder.com/100" },
      { id: 9, name: "Sunflower", price: 5, img: "https://via.placeholder.com/100" },
      { id: 10, name: "Lavender", price: 11, img: "https://via.placeholder.com/100" },
      { id: 11, name: "Hibiscus", price: 10, img: "https://via.placeholder.com/100" },
      { id: 12, name: "Marigold", price: 4, img: "https://via.placeholder.com/100" }
    ],
    Succulents: [
      { id: 13, name: "Echeveria", price: 6, img: "https://via.placeholder.com/100" },
      { id: 14, name: "Jade Plant", price: 9, img: "https://via.placeholder.com/100" },
      { id: 15, name: "Cactus", price: 5, img: "https://via.placeholder.com/100" },
      { id: 16, name: "Agave", price: 13, img: "https://via.placeholder.com/100" },
      { id: 17, name: "Haworthia", price: 7, img: "https://via.placeholder.com/100" },
      { id: 18, name: "Sedum", price: 6, img: "https://via.placeholder.com/100" }
    ]
  };

  const isAdded = (id) => {
    return cartItems.some(item => item.id === id);
  };

  return (
    <div>

      {/* Navbar */}
      <nav style={{ display: "flex", justifyContent: "space-between", padding: "10px", background: "#4CAF50", color: "white" }}>
        <h2>🌿 Paradise Nursery</h2>
        <div>
          <span style={{ margin: "10px" }}>Home</span>
          <span style={{ margin: "10px" }}>Plants</span>
          <span style={{ margin: "10px" }}>
            Cart ({cartItems.reduce((total, item) => total + item.quantity, 0)})
          </span>
        </div>
      </nav>

      <h1>Our Plants</h1>

      {Object.keys(plants).map(category => (
        <div key={category}>
          <h2>{category}</h2>

          {plants[category].map(plant => (
            <div key={plant.id} style={{ border: "1px solid #ccc", margin: "10px", padding: "10px" }}>
              
              <img src={plant.img} alt={plant.name} />
              <p>{plant.name}</p>
              <p>${plant.price}</p>

              <button
                onClick={() => dispatch(addItem(plant))}
                disabled={isAdded(plant.id)}
              >
                {isAdded(plant.id) ? "Added" : "Add to Cart"}
              </button>

            </div>
          ))}
        </div>
      ))}
    </div>
  );
}