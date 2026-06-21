import React from 'react';

const Features = () => {
  return (
    <div className="max-w-7xl mx-auto px-6 py-12 -mt-8 relative z-10">
      <div className="bg-white rounded-3xl shadow-xl p-8 grid grid-cols-2 md:grid-cols-4 gap-8">
        <div className="text-center">
          <div className="text-5xl mb-3">🚚</div>
          <h4 className="font-bold">Time Pe Delivery</h4>
          <p className="text-sm text-gray-600 mt-1">On-time delivery to every village</p>
        </div>
        <div className="text-center">
          <div className="text-5xl mb-3">🏷️</div>
          <h4 className="font-bold">Best Wholesale Rate</h4>
          <p className="text-sm text-gray-600 mt-1">Lowest market rates guaranteed</p>
        </div>
        <div className="text-center">
          <div className="text-5xl mb-3">⭐</div>
          <h4 className="font-bold">Quality Products</h4>
          <p className="text-sm text-gray-600 mt-1">100% original & trusted products</p>
        </div>
        <div className="text-center">
          <div className="text-5xl mb-3">🤝</div>
          <h4 className="font-bold">Long Term Relationship</h4>
          <p className="text-sm text-gray-600 mt-1">Growing together with trust</p>
        </div>
      </div>
    </div>
  );
};

export default Features;