import React, { useState } from 'react';

const Products = () => {
  const [searchTerm, setSearchTerm] = useState("");

  const products = [
    { emoji: "🍪", name: "Biscuits", desc: "Parle-G, Britannia, Sunfeast, Unibic, Krackjack, 50-50 & more", popular: true },
    { emoji: "🥟", name: "Namkeen", desc: "Haldiram's, Kurkure, Lays, Bikaji, Balaji, Yellow Diamond", popular: true },
    { emoji: "🫖", name: "Tea", desc: "Tata Tea, Taj Mahal, Red Label, Lipton, 3 Roses, Girnar" },
    { emoji: "🛢️", name: "Edible Oil", desc: "Fortune, Sundrop, Saffola, Dhara, Gemini, Dalda" },
    { emoji: "🧺", name: "Detergent", desc: "Surf Excel, Tide, Ariel, Ghadi, Wheel, Nirma" },
    { emoji: "🧼", name: "Soap & Body Wash", desc: "Lux, Dove, Lifebuoy, Dettol, Pears, Santoor" },
    { emoji: "🧴", name: "Shampoo & Hair Oil", desc: "Clinic Plus, Head & Shoulders, Pantene, Sunsilk, Parachute" },
    { emoji: "🏠", name: "Daily Use Items", desc: "Toothpaste, Face Wash, Dishwash, Floor Cleaner & more" },
  ];

  const filteredProducts = products.filter(item =>
    item.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    item.desc.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const openWhatsApp = (category) => {
    const message = `Namaste!%0AI%20want%20the%20best%20wholesale%20price%20list%20of%20*${encodeURIComponent(category)}*%20category.%20Please%20send%20details.`;
    window.open(`https://wa.me/7972448328?text=${message}`, '_blank');
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero */}
      <section className="bg-gradient-to-br from-green-900 via-emerald-800 to-teal-900 text-white py-20">
        <div className="max-w-7xl mx-auto px-6 text-center">
          <h1 className="text-5xl md:text-6xl font-bold mb-6">Our Premium Products</h1>
          <p className="text-xl text-green-100">Best Quality FMCG at Wholesale Rates</p>
        </div>
      </section>

      {/* Search Bar */}
      <div className="max-w-5xl mx-auto px-6 -mt-8 relative z-10">
        <div className="bg-white rounded-3xl shadow-2xl p-3 flex flex-col md:flex-row gap-4">
          <input
            type="text"
            placeholder="Search products... (Biscuits, Namkeen, Tea...)"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="flex-1 px-8 py-5 rounded-2xl focus:outline-none text-lg border border-gray-200"
          />
          <button 
            onClick={() => window.open('https://wa.me/7972448328?text=Please%20send%20me%20the%20latest%20full%20price%20list', '_blank')}
            className="bg-red-600 hover:bg-red-700 text-white px-10 py-5 rounded-2xl font-semibold flex items-center gap-3 whitespace-nowrap"
          >
            📄 Full Price List
          </button>
        </div>
      </div>

      {/* Products Grid */}
      <section className="max-w-7xl mx-auto px-6 py-20">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
          {filteredProducts.map((item, index) => (
            <div 
              key={index}
              className="group bg-white rounded-3xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-500 hover:-translate-y-3 border hover:border-green-200"
            >
              <div className="h-64 flex items-center justify-center bg-gradient-to-br from-green-50 to-emerald-50 text-9xl transition-transform group-hover:scale-110 duration-500">
                {item.emoji}
              </div>

              <div className="p-8">
                <div className="flex justify-between items-start mb-4">
                  <h3 className="text-3xl font-bold text-gray-900">{item.name}</h3>
                  {item.popular && <span className="px-3 py-1 text-xs bg-green-100 text-green-700 rounded-full font-medium">Popular</span>}
                </div>

                <p className="text-gray-600 mb-8 min-h-[70px]">{item.desc}</p>

                <button 
                  onClick={() => openWhatsApp(item.name)}
                  className="w-full bg-green-600 hover:bg-green-700 text-white py-4 rounded-2xl font-semibold text-lg transition-all active:scale-95 flex items-center justify-center gap-2"
                >
                  💬 Ask Best Wholesale Price
                </button>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Bottom CTA */}
      <section className="bg-gradient-to-br from-green-700 to-emerald-800 text-white py-24 text-center">
        <div className="max-w-4xl mx-auto px-6">
          <h2 className="text-5xl font-bold mb-6">Ready to Stock Your Shop?</h2>
          <p className="text-2xl text-green-100 mb-10">Get instant best rates on WhatsApp</p>
          <button 
            onClick={() => window.open('https://wa.me/7972448328?text=Hello,%20please%20send%20me%20the%20full%20wholesale%20price%20list', '_blank')}
            className="bg-white text-green-800 hover:bg-yellow-300 hover:text-green-900 text-2xl font-bold px-16 py-7 rounded-3xl transition hover:scale-105 shadow-2xl"
          >
            💬 Get Full Price List Now
          </button>
        </div>
      </section>
    </div>
  );
};

export default Products;