import React, { useState } from "react";

function App() {
  const products = [
    {
      id: 1,
      name: "Wireless Headphone",
      price: 120,
      image: "https://picsum.photos/300/250?random=1",
    },
    {
      id: 2,
      name: "Gaming Mouse",
      price: 80,
      image: "https://picsum.photos/300/250?random=2",
    },
    {
      id: 3,
      name: "Mechanical Keyboard",
      price: 150,
      image: "https://picsum.photos/300/250?random=3",
    },
    {
      id: 4,
      name: "Smart Watch",
      price: 200,
      image: "https://picsum.photos/300/250?random=4",
    },
    {
      id: 5,
      name: "Bluetooth Speaker",
      price: 90,
      image: "https://picsum.photos/300/250?random=5",
    },
    {
      id: 6,
      name: "Laptop Bag",
      price: 60,
      image: "https://picsum.photos/300/250?random=6",
    },
  ];

  const [cart, setCart] = useState([]);

  const addToCart = (product) => {
    const exist = cart.find((item) => item.id === product.id);

    if (exist) {
      setCart(
        cart.map((item) =>
          item.id === product.id
            ? { ...item, quantity: item.quantity + 1 }
            : item
        )
      );
    } else {
      setCart([...cart, { ...product, quantity: 1 }]);
    }
  };

  const increaseQty = (id) => {
    setCart(
      cart.map((item) =>
        item.id === id
          ? { ...item, quantity: item.quantity + 1 }
          : item
      )
    );
  };

  const decreaseQty = (id) => {
    setCart(
      cart
        .map((item) =>
          item.id === id
            ? { ...item, quantity: item.quantity - 1 }
            : item
        )
        .filter((item) => item.quantity > 0)
    );
  };

  const removeItem = (id) => {
    setCart(cart.filter((item) => item.id !== id));
  };

  const total = cart.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );

  return (
    <div className="min-h-screen bg-gray-100 p-8">
      <h1 className="text-4xl font-bold text-center text-blue-600 mb-10">
        🛒 React Add To Cart
      </h1>

      <div className="grid lg:grid-cols-4 gap-8">
        {/* Products */}
        <div className="lg:col-span-3 grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {products.map((product) => (
            <div
              key={product.id}
              className="bg-white rounded-xl shadow-lg overflow-hidden hover:scale-105 duration-300"
            >
              <img
                src={product.image}
                alt={product.name}
                className="w-full h-52 object-cover"
              />

              <div className="p-4">
                <h2 className="text-xl font-bold">{product.name}</h2>

                <p className="text-green-600 text-lg font-semibold mt-2">
                  ${product.price}
                </p>

                <button
                  onClick={() => addToCart(product)}
                  className="mt-4 w-full bg-blue-600 hover:bg-blue-700 text-white py-2 rounded-lg"
                >
                  Add To Cart
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* Cart */}
        <div className="bg-white rounded-xl shadow-lg p-5 h-fit sticky top-5">
          <h2 className="text-2xl font-bold mb-5">
            Cart ({cart.length})
          </h2>

          {cart.length === 0 ? (
            <p className="text-gray-500">
              Your cart is empty.
            </p>
          ) : (
            <>
              {cart.map((item) => (
                <div
                  key={item.id}
                  className="border-b pb-4 mb-4"
                >
                  <h3 className="font-bold">{item.name}</h3>

                  <p className="text-green-600">
                    ${item.price}
                  </p>

                  <div className="flex items-center gap-2 mt-2">
                    <button
                      onClick={() => decreaseQty(item.id)}
                      className="bg-red-500 text-white px-3 rounded"
                    >
                      -
                    </button>

                    <span className="font-bold">
                      {item.quantity}
                    </span>

                    <button
                      onClick={() => increaseQty(item.id)}
                      className="bg-green-500 text-white px-3 rounded"
                    >
                      +
                    </button>
                  </div>

                  <button
                    onClick={() => removeItem(item.id)}
                    className="mt-3 bg-red-600 text-white px-4 py-1 rounded hover:bg-red-700"
                  >
                    Remove
                  </button>
                </div>
              ))}

              <div className="mt-6 border-t pt-4">
                <h2 className="text-2xl font-bold">
                  Total: ${total}
                </h2>

                <button className="w-full mt-4 bg-green-600 hover:bg-green-700 text-white py-3 rounded-lg">
                  Checkout
                </button>
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  );
}

export default App;