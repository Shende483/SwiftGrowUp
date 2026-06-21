import React from 'react';

const FloatingWhatsApp = () => {
  const openWhatsApp = () => {
    const message = "Namaste%20%F0%9F%91%8B%0A%0ASwiftGrowUp%20Wholesale%20Supply%0A%0AI%20want%20to%20know%20the%20best%20wholesale%20prices.";
    window.open(`https://wa.me/7972448328?text=${message}`, '_blank');
  };

  return (
    <button
      onClick={openWhatsApp}
      className="fixed bottom-6 right-6 bg-[#25D366] hover:bg-[#20ba5a] text-white p-4 rounded-full shadow-2xl z-50 flex items-center gap-3 text-lg font-medium transition-all hover:scale-110"
    >
      <span className="text-3xl">💬</span>
      <span className="hidden md:inline">WhatsApp</span>
    </button>
  );
};

export default FloatingWhatsApp;