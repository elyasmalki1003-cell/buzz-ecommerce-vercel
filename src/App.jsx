import { useState } from 'react';
import './App.css';

const products = [
  {
    id: 1,
    name: 'Buzz Wireless Earbuds',
    price: 89.99,
    image: 'https://images.unsplash.com/photo-1590658268037-6bf12165a8df?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80',
    description: 'Premium wireless earbuds with noise cancellation.',
  },
  {
    id: 2,
    name: 'Buzz Smartwatch',
    price: 249.99,
    image: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80',
    description: 'Smartwatch with heart rate monitor and GPS.',
  },
  {
    id: 3,
    name: 'Buzz Portable Speaker',
    price: 129.99,
    image: 'https://images.unsplash.com/photo-1546435770-a3e426bf472b?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80',
    description: 'Bluetooth speaker with 360° sound.',
  },
];

function App() {
  const [cart, setCart] = useState([]);

  const addToCart = (product) => {
    setCart([...cart, product]);
  };

  const removeFromCart = (id) => {
    setCart(cart.filter(item => item.id !== id));
  };

  const totalPrice = cart.reduce((sum, item) => sum + item.price, 0);

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white shadow">
        <div className="container mx-auto px-4 py-6 flex justify-between items-center">
          <h1 className="text-3xl font-bold text-indigo-600">Buzz E‑commerce</h1>
          <div className="flex items-center space-x-4">
            <div className="relative">
              <svg className="w-8 h-8 text-gray-700" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z"></path>
              </svg>
              {cart.length > 0 && (
                <span className="absolute -top-2 -right-2 bg-red-500 text-white rounded-full w-6 h-6 flex items-center justify-center text-sm font-bold">
                  {cart.length}
                </span>
              )}
            </div>
            <span className="font-semibold">Cart ({cart.length})</span>
          </div>
        </div>
      </header>

      <main className="container mx-auto px-4 py-8">
        {/* Hero */}
        <section className="mb-12 text-center">
          <h2 className="text-4xl font-bold text-gray-800 mb-4">Premium Tech for Everyday Life</h2>
          <p className="text-gray-600 max-w-2xl mx-auto">Discover the latest Buzz gadgets with cutting‑edge design and performance.</p>
        </section>

        {/* Products */}
        <section className="mb-12">
          <h3 className="text-2xl font-bold text-gray-800 mb-6">Featured Products</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {products.map(product => (
              <div key={product.id} className="bg-white rounded-xl shadow-lg overflow-hidden hover:shadow-2xl transition-shadow duration-300">
                <img src={product.image} alt={product.name} className="w-full h-64 object-cover" />
                <div className="p-6">
                  <h4 className="text-xl font-bold text-gray-800 mb-2">{product.name}</h4>
                  <p className="text-gray-600 mb-4">{product.description}</p>
                  <div className="flex items-center justify-between">
                    <span className="text-2xl font-bold text-indigo-600">${product.price.toFixed(2)}</span>
                    <button
                      onClick={() => addToCart(product)}
                      className="bg-indigo-600 hover:bg-indigo-700 text-white font-semibold py-2 px-6 rounded-lg transition-colors duration-300"
                    >
                      Add to Cart
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Cart */}
        <section className="bg-white rounded-xl shadow-lg p-6">
          <h3 className="text-2xl font-bold text-gray-800 mb-6">Your Shopping Cart</h3>
          {cart.length === 0 ? (
            <p className="text-gray-500 text-center py-8">Your cart is empty. Add some products!</p>
          ) : (
            <>
              <ul className="divide-y divide-gray-200">
                {cart.map(item => (
                  <li key={item.id} className="py-4 flex items-center justify-between">
                    <div className="flex items-center">
                      <img src={item.image} alt={item.name} className="w-16 h-16 object-cover rounded-lg mr-4" />
                      <div>
                        <h4 className="font-bold text-gray-800">{item.name}</h4>
                        <p className="text-gray-600">${item.price.toFixed(2)}</p>
                      </div>
                    </div>
                    <button
                      onClick={() => removeFromCart(item.id)}
                      className="text-red-500 hover:text-red-700 font-semibold"
                    >
                      Remove
                    </button>
                  </li>
                ))}
              </ul>
              <div className="border-t pt-6 mt-6 flex justify-between items-center">
                <span className="text-2xl font-bold text-gray-800">Total: <span className="text-indigo-600">${totalPrice.toFixed(2)}</span></span>
                <button className="bg-green-600 hover:bg-green-700 text-white font-bold py-3 px-8 rounded-lg text-lg transition-colors duration-300">
                  Checkout
                </button>
              </div>
            </>
          )}
        </section>

        {/* Footer note */}
        <div className="mt-12 text-center text-gray-500 text-sm">
          <p>This is a demo e‑commerce site built for Vercel deployment. No real transactions.</p>
        </div>
      </main>
    </div>
  );
}

export default App;