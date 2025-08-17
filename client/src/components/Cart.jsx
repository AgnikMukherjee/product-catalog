import { useContext } from "react";
import { CartContext } from "../context/CartContext";

const Cart = () => {
  const { cart, updateQty } = useContext(CartContext);
  const total = cart.reduce((sum, item) => sum + item.price * item.qty, 0);

  return (
    <div className="p-6">
      <h1 className="text-xl font-bold">Shopping Cart</h1>
      {cart.map((item) => (
        <div key={item._id} className="flex items-center justify-between border p-4 my-2">
          <span>{item.title}</span>
          <input
            type="number"
            value={item.qty}
            onChange={(e) => updateQty(item._id, parseInt(e.target.value))}
            className="border w-16 text-center"
          />
          <span>₹{item.price * item.qty}</span>
        </div>
      ))}
      <h2 className="text-lg font-bold mt-4">Total: ₹{total}</h2>
    </div>
  );
};

export default Cart;
