import React from "react";
import { useSelector, useDispatch } from "react-redux";
import { removeItem, updateQuantity } from "./CartSlice";

export default function CartItem() {
  const cartItems = useSelector(state => state.cart.items);
  const dispatch = useDispatch();

  const totalAmount = cartItems.reduce(
    (total, item) => total + item.price * item.quantity,
    0
  );

  return (
    <div>
      <h1>Shopping Cart</h1>

      {cartItems.length === 0 ? (
        <p>Your cart is empty</p>
      ) : (
        cartItems.map(item => (
          <div key={item.id} style={{ border: "1px solid #ccc", margin: "10px", padding: "10px" }}>
            
            {/* Thumbnail */}
            <img src={item.img} alt={item.name} />

            {/* Details */}
            <h3>{item.name}</h3>
            <p>Unit Price: ${item.price}</p>
            <p>Total: ${item.price * item.quantity}</p>

            {/* Quantity Controls */}
            <button onClick={() => dispatch(updateQuantity({ id: item.id, amount: 1 }))}>
              +
            </button>

            <span> {item.quantity} </span>

            <button onClick={() => dispatch(updateQuantity({ id: item.id, amount: -1 }))}>
              -
            </button>

            {/* Delete */}
            <button onClick={() => dispatch(removeItem(item.id))}>
              Delete
            </button>

          </div>
        ))
      )}

      {/* Total Cart Amount */}
      <h2>Total Amount: ${totalAmount}</h2>

      {/* Checkout */}
      <button onClick={() => alert("Coming Soon")}>
        Checkout
      </button>

      {/* Continue Shopping */}
      <button onClick={() => window.location.reload()}>
        Continue Shopping
      </button>
    </div>
  );
}