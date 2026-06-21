import React from 'react';

const Stats = () => {
  return (
    <div className="max-w-7xl mx-auto px-4 py-12 bg-white">
      <div className="grid grid-cols-3 md:grid-cols-3 gap-8 text-center">
        <div>
          <div className="text-5xl font-bold text-green-600 mb-2">5000+</div>
          <div className="text-gray-600 font-medium">Products</div>
        </div>
        <div>
          <div className="text-5xl font-bold text-green-600 mb-2">1200+</div>
          <div className="text-gray-600 font-medium">Retailers</div>
        </div>
        <div>
          <div className="text-5xl font-bold text-green-600 mb-2">24/7</div>
          <div className="text-gray-600 font-medium">Support</div>
        </div>
      </div>
    </div>
  );
};

export default Stats;