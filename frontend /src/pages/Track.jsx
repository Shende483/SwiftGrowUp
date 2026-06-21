import React, { useState, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';

const Track = () => {
  const [searchParams] = useSearchParams();
  const [orderId, setOrderId] = useState(searchParams.get('orderId') || '');
  const [phone, setPhone] = useState('');
  const [loading, setLoading] = useState(false);
  const [orderStatus, setOrderStatus] = useState(null);
  const [error, setError] = useState('');

  const handleTrackOrder = (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    setTimeout(() => {
      setLoading(false);

      if (orderId.length < 4 || phone.length < 10) {
        setError("Order ID किंवा Phone Number चुकीचे आहे.");
        return;
      }

      // Simulate Order Placed Time (आत्ता पासून 20 तास आधी)
      const orderPlacedTime = new Date(Date.now() - 20 * 60 * 60 * 1000); 

      const now = new Date();
      const timeSinceOrder = (now - orderPlacedTime) / (1000 * 60); // minutes मध्ये

      const steps = [
        { 
          title: "Order Placed", 
          done: true, 
          time: orderPlacedTime.toLocaleDateString('en-IN', { day: 'numeric', month: 'short' })
        },
        { 
          title: "Order Confirmed", 
          done: timeSinceOrder > 5, 
          time: "5 minutes after order" 
        },
        { 
          title: "Packed", 
          done: timeSinceOrder > 360,   // 6 hours
          time: "6 hours after order" 
        },
        { 
          title: "Shipped", 
          done: timeSinceOrder > 780,   // 13 hours
          time: "13 hours after order" 
        },
        { 
          title: "Delivered", 
          done: timeSinceOrder > 2880,  // 48 hours (2 days)
          time: "Expected Delivery" 
        },
      ];

      setOrderStatus({
        orderId: orderId.toUpperCase(),
        phone: phone,
        orderPlacedTime: orderPlacedTime,
        estimatedDelivery: new Date(Date.now() + 4 * 24 * 60 * 60 * 1000).toLocaleDateString('en-IN', { day: 'numeric', month: 'long' }),
        steps: steps,
        progress: Math.min(100, Math.floor((steps.filter(s => s.done).length / steps.length) * 100))
      });
    }, 1400);
  };

  const resetForm = () => {
    setOrderId('');
    setPhone('');
    setOrderStatus(null);
    setError('');
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <section className="bg-gradient-to-br from-green-800 to-emerald-900 text-white py-20">
        <div className="max-w-4xl mx-auto px-6 text-center">
          <h1 className="text-5xl md:text-6xl font-bold mb-4">Track Your Order</h1>
          <p className="text-xl text-green-100">Order ID आणि Phone Number टाका</p>
        </div>
      </section>

      <div className="max-w-3xl mx-auto px-6 py-16">
        {!orderStatus ? (
          <div className="bg-white rounded-3xl shadow-xl p-10">
            <h2 className="text-3xl font-bold text-center mb-8">Track Your Order</h2>

            <form onSubmit={handleTrackOrder} className="space-y-6">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Order ID</label>
                <input
                  type="text"
                  placeholder="SGW-20260619-4521"
                  value={orderId}
                  onChange={(e) => setOrderId(e.target.value)}
                  required
                  className="w-full border border-gray-300 p-4 rounded-2xl focus:outline-none focus:border-green-500 text-lg"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Phone Number</label>
                <input
                  type="tel"
                  placeholder="7972448328"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  required
                  className="w-full border border-gray-300 p-4 rounded-2xl focus:outline-none focus:border-green-500 text-lg"
                />
              </div>

              {error && <p className="text-red-600 text-center font-medium">{error}</p>}

              <button
                type="submit"
                disabled={loading}
                className="w-full bg-green-600 hover:bg-green-700 disabled:bg-gray-400 text-white font-bold py-5 rounded-2xl text-xl transition"
              >
                {loading ? "Checking Status..." : "Track Order"}
              </button>
            </form>
          </div>
        ) : (
          <div className="bg-white rounded-3xl shadow-xl p-10">
            <div className="flex justify-between items-center mb-8">
              <div>
                <p className="text-sm text-gray-500">Order ID</p>
                <p className="text-2xl font-bold text-green-700">{orderStatus.orderId}</p>
              </div>
              <button onClick={resetForm} className="text-green-600 hover:underline">New Order</button>
            </div>

            <div className="space-y-8">
              {orderStatus.steps.map((step, index) => (
                <div key={index} className="flex items-start gap-5">
                  <div className={`w-11 h-11 rounded-full flex items-center justify-center text-2xl flex-shrink-0 transition-all
                    ${step.done ? 'bg-green-600 text-white scale-110' : 'bg-gray-200 text-gray-400'}`}>
                    {step.done ? '✓' : index + 1}
                  </div>
                  <div className="flex-1 pt-2">
                    <p className={`text-xl font-semibold ${step.done ? 'text-green-700' : 'text-gray-400'}`}>
                      {step.title}
                    </p>
                    <p className="text-gray-500 text-sm">{step.time}</p>
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-12 p-8 bg-green-50 rounded-2xl border border-green-100">
              <p className="font-semibold text-green-800 text-lg">
                Expected Delivery: {orderStatus.estimatedDelivery}
              </p>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default Track;