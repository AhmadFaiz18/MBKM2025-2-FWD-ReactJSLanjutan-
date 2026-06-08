import { useEffect, useState } from "react";
import { getCart } from "../../../_utils/cart";
import { Link } from "react-router-dom";

export default function Cart() {
  const [cart, setCart] = useState([]);

  useEffect(() => {
  const updateCart = () => {
    setCart(getCart());
  };

  updateCart();

  window.addEventListener("storage", updateCart);

  return () => window.removeEventListener("storage", updateCart);
}, []);

  const total = cart.reduce((sum, item) => sum + item.price * item.qty, 0);

  return (
    <div className="max-w-screen-xl mx-auto px-4 py-10">
      <h1 className="text-2xl font-bold mb-6">Your Cart</h1>

      {cart.length === 0 ? (
        <p>Cart masih kosong</p>
      ) : (
        <>
          <div className="space-y-4">
            {cart.map((item) => (
              <div
                key={item.id}
                className="flex justify-between border p-4 rounded"
              >
                <div>
                  <h2 className="font-semibold">{item.title}</h2>
                  <p>Qty: {item.qty}</p>
                </div>

                <p>Rp {item.price * item.qty}</p>
              </div>
            ))}
          </div>

          <div className="mt-6 font-bold text-xl">
            Total: Rp {total}
          </div>

          <Link
            to="/checkout"
            className="mt-4 inline-block bg-indigo-600 text-white px-4 py-2 rounded"
          >
            Checkout
          </Link>
        </>
      )}
    </div>
  );
}