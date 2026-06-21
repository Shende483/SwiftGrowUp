import React, { useState } from 'react';
import { Link } from 'react-router-dom';

const PlaceOrder = () => {
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    address: '',
    product: ''
  });
  const [orderPlaced, setOrderPlaced] = useState(false);
  const [orderId, setOrderId] = useState('');

  const generateOrderId = () => {
    const date = new Date();
    const random = Math.floor(1000 + Math.random() * 9000);
    return `SGW-${date.getFullYear()}${(date.getMonth()+1).toString().padStart(2,'0')}${date.getDate().toString().padStart(2,'0')}-${random}`;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    
    const newOrderId = generateOrderId();
    setOrderId(newOrderId);
    setOrderPlaced(true);

    // WhatsApp वर Order Confirmation पाठवणे
    const message = `Namaste!%0A*New Order*%0AOrder ID: *${newOrderId}*%0AName: ${formData.name}%0APhone: ${formData.phone}%0AAddress: ${formData.address}%0AProduct: ${formData.product}`;
    window.open(`https://wa.me/7972448328?text=${message}`, '_blank');
  };

  if (orderPlaced) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center p-6">
        <div className="bg-white rounded-3xl shadow-2xl p-12 max-w-lg w-full text-center">
          <div className="text-6xl mb-6">🎉</div>
          <h2 className="text-4xl font-bold text-green-700 mb-4">Order Placed Successfully!</h2>
          <p className="text-xl text-gray-600 mb-8">Your Order ID is</p>
          
          <div className="bg-green-50 border-2 border-green-600 rounded-2xl py-6 px-8 mb-8">
            <p className="text-sm text-gray-500">Order ID</p>
            <p className="text-4xl font-bold text-green-700 tracking-widest">{orderId}</p>
          </div>

          <p className="text-gray-600 mb-8">Save this Order ID. You can track your order using this ID.</p>

          <Link 
            to={`/track?orderId=${orderId}`}
            className="block w-full bg-green-600 text-white py-4 rounded-2xl font-bold text-lg mb-4"
          >
            Track Your Order
          </Link>

          <button 
            onClick={() => window.location.reload()}
            className="text-green-600 font-medium"
          >
            Place Another Order
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 py-20">
      <div className="max-w-2xl mx-auto px-6">
        <h1 className="text-5xl font-bold text-center mb-12">Place Your Order</h1>

        <form onSubmit={handleSubmit} className="bg-white rounded-3xl shadow-xl p-10 space-y-6">
          <input
            type="text"
            placeholder="Full Name"
            required
            onChange={(e) => setFormData({...formData, name: e.target.value})}
            className="w-full p-4 border rounded-2xl"
          />
          <input
            type="tel"
            placeholder="Phone Number"
            required
            onChange={(e) => setFormData({...formData, phone: e.target.value})}
            className="w-full p-4 border rounded-2xl"
          />
          <textarea
            placeholder="Full Address"
            required
            onChange={(e) => setFormData({...formData, address: e.target.value})}
            className="w-full p-4 border rounded-2xl h-28"
          />
          <input
            type="text"
            placeholder="Products / Requirements (e.g. 10kg Tea, 50 Biscuits)"
            required
            onChange={(e) => setFormData({...formData, product: e.target.value})}
            className="w-full p-4 border rounded-2xl"
          />

          <button 
            type="submit"
            className="w-full bg-green-600 hover:bg-green-700 text-white font-bold py-5 rounded-2xl text-xl"
          >
            Place Order & Get Order ID
          </button>
        </form>
      </div>
    </div>
  );
};

export default PlaceOrder;