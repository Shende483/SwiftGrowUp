// components/Bottombar.jsx
import React from 'react';

const Bottombar = () => {
  return (
    <div className="fixed bottom-0 left-0 right-0 bg-white border-t md:hidden z-50 shadow">
      <div className="flex justify-around py-3">
        <a href="https://wa.me/7972448328" target="_blank" className="flex flex-col items-center text-green-600">
          💬<span className="text-xs">WhatsApp</span>
        </a>
        <a href="tel:7972448328" className="flex flex-col items-center text-green-600">
          📞<span className="text-xs">Call</span>
        </a>
      </div>
    </div>
  );
};

export default Bottombar;