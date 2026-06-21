import React from 'react';

const HeroSection = () => {
  const WA_NUMBER = "7972448328";

  return (
    <div className="bg-gradient-to-br from-green-800 to-green-700 text-white py-16">
      <div className="max-w-7xl mx-auto px-4">
        <div className="text-center md:text-left max-w-3xl mx-auto">
          <p className="text-green-300 font-medium tracking-widest mb-2">
            🚚 WHOLESALE • FMCG • DISTRIBUTION
          </p>
          
          <h1 className="text-5xl md:text-6xl font-bold leading-tight mb-4">
            SwiftGrowUp<br />
            <span className="text-green-200">Wholesale Supply</span>
          </h1>

          <p className="text-2xl text-green-100 mb-6">Aapka Vishwas, Hamari Seva</p>

          <p className="text-lg text-gray-200 max-w-2xl mx-auto md:mx-0">
            Premium quality FMCG products, groceries, biscuits, tea, detergent, soap, shampoo and daily-use items at wholesale prices with fast delivery across Maharashtra.
          </p>

          <div className="flex flex-wrap gap-4 justify-center md:justify-start mt-10">
            <a
              href={`https://wa.me/${WA_NUMBER}?text=Hello%20SwiftGrowUp%2C%20wholesale%20products%20baddal%20mahiti%20pahije`}
              target="_blank"
              className="bg-green-600 hover:bg-green-500 px-8 py-4 rounded-2xl font-semibold flex items-center gap-3 text-lg"
            >
              💬 Order on WhatsApp
            </a>
            <a
              href={`tel:${WA_NUMBER}`}
              className="border-2 border-white hover:bg-white/10 px-8 py-4 rounded-2xl font-semibold flex items-center gap-3 text-lg"
            >
              📞 Call Now
            </a>
          </div>
        </div>
      </div>
    </div>
  );
};

export default HeroSection;