import React from "react";

const About = () => {
  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero Section */}
      <section className="bg-white py-20">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid lg:grid-cols-2 gap-12 items-center">

            {/* Left Text */}
            <div>
              <p className="text-green-600 font-semibold text-xl mb-4">About Us</p>
              <h1 className="text-5xl md:text-7xl font-bold leading-tight">
                Your Trusted<br />
                <span className="text-green-600">Wholesale Partner</span>
              </h1>
              <p className="mt-8 text-xl text-gray-600 leading-relaxed">
                SwiftGrowUp Wholesale Supply is a trusted and fast-growing FMCG wholesale platform based in Maharashtra.
              </p>
              <p className="mt-4 text-xl text-gray-600 leading-relaxed">
                We supply best quality FMCG products at wholesale prices with reliable delivery to villages and towns.
              </p>

              <div className="flex flex-wrap gap-4 mt-10">
                <a 
                  href="https://wa.me/7972448328" 
                  target="_blank" 
                  rel="noreferrer"
                  className="bg-green-600 text-white px-8 py-4 rounded-2xl font-semibold hover:bg-green-700 transition"
                >
                  WhatsApp Order
                </a>
                <a 
                  href="tel:+917972448328" 
                  className="border-2 border-green-600 text-green-600 px-8 py-4 rounded-2xl font-semibold hover:bg-green-50 transition"
                >
                  Call Now
                </a>
              </div>
            </div>

            {/* Right Image */}
            <div className="relative">
              <img
                src="/about-warehouse.jpg"
                alt="SwiftGrowUp Warehouse"
                className="rounded-3xl shadow-2xl w-full"
              />
              <div className="absolute -bottom-6 -right-6 bg-green-600 text-white p-6 rounded-2xl shadow-xl">
                <p className="font-bold text-3xl">500+</p>
                <p className="text-sm">Happy Retailers</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Mission Section with Image */}
      <section className="max-w-7xl mx-auto px-6 py-20">
        <div className="grid lg:grid-cols-2 gap-12 items-center bg-white rounded-3xl shadow-lg overflow-hidden">
          
          {/* Left Image */}
          <div className="relative h-full min-h-[420px]">
            <img
              src="/about-delivery.jpg"
              alt="SwiftGrowUp Delivery"
              className="absolute inset-0 w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-black/50 to-transparent"></div>
          </div>

          {/* Right Mission Text */}
          <div className="p-10 lg:p-16">
            <div className="text-6xl mb-6">🎯</div>
            <h2 className="text-4xl font-bold text-green-700 mb-6">Our Mission</h2>
            <p className="text-xl text-gray-600 leading-relaxed">
              To provide high-quality products at the lowest market rates 
              with on-time delivery to every village and town.
            </p>
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="max-w-7xl mx-auto px-6 py-20">
        <h2 className="text-4xl font-bold text-center mb-12">Why Choose Us?</h2>
        <div className="grid md:grid-cols-2 gap-8">
          {[
            { icon: "🛡️", title: "100% Original Products", desc: "We deal only in genuine and trusted brands." },
            { icon: "💰", title: "Lowest Wholesale Rates", desc: "Best prices to help your business grow." },
            { icon: "🚚", title: "Fast & Reliable Delivery", desc: "Timely delivery to villages and towns." },
            { icon: "📦", title: "Wide Product Range", desc: "Everything you need, all in one place." },
            { icon: "🤝", title: "Long-term Trust", desc: "Building strong relationships with retailers." },
          ].map((item, index) => (
            <div key={index} className="flex gap-5 bg-white p-8 rounded-3xl shadow hover:shadow-xl transition">
              <div className="text-4xl flex-shrink-0">{item.icon}</div>
              <div>
                <h3 className="font-bold text-xl mb-2">{item.title}</h3>
                <p className="text-gray-600">{item.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Stats */}
      <section className="max-w-7xl mx-auto px-6 pb-20">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
          <div className="bg-white p-8 rounded-3xl shadow">
            <h3 className="text-5xl font-bold text-green-600">500+</h3>
            <p className="mt-2 text-gray-600">Retail Partners</p>
          </div>
          <div className="bg-white p-8 rounded-3xl shadow">
            <h3 className="text-5xl font-bold text-green-600">1000+</h3>
            <p className="mt-2 text-gray-600">Products</p>
          </div>
          <div className="bg-white p-8 rounded-3xl shadow">
            <h3 className="text-5xl font-bold text-green-600">100+</h3>
            <p className="mt-2 text-gray-600">Villages Served</p>
          </div>
          <div className="bg-white p-8 rounded-3xl shadow">
            <h3 className="text-5xl font-bold text-green-600">100%</h3>
            <p className="mt-2 text-gray-600">Quality Guarantee</p>
          </div>
        </div>
      </section>

      {/* Final Tagline */}
      <section className="max-w-7xl mx-auto px-6 pb-20">
        <div className="bg-gradient-to-r from-green-700 to-emerald-600 text-white rounded-3xl p-16 text-center">
          <h2 className="text-5xl font-bold italic">"Your Trust, Our Service"</h2>
          <p className="mt-4 text-xl text-green-100">This is not just a tagline, it's our promise.</p>
        </div>
      </section>
    </div>
  );
};

export default About;