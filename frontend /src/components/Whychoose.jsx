import React from "react";

const Whychoose = () => {
  const features = [
    {
      icon: "📦",
      title: "Wide Range of Products",
      description: "Thousands of FMCG and grocery products available.",
    },
    {
      icon: "₹",
      title: "Affordable Wholesale Price",
      description: "Competitive wholesale pricing for retailers.",
    },
    {
      icon: "🚚",
      title: "Fast & Safe Delivery",
      description: "Reliable delivery across Maharashtra.",
    },
    {
      icon: "🤝",
      title: "Trusted by Retailers",
      description: "Building long-term relationships with customers.",
    },
  ];

  return (
    <section id="about" className="py-20 bg-green-700 text-white">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center">
          <h2 className="text-5xl font-bold">
            Why Choose SwiftGrowUp?
          </h2>

          <p className="mt-4 text-green-100 max-w-2xl mx-auto">
            We are committed to providing quality products,
            affordable prices, and excellent customer service.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 mt-16">
          {features.map((item, index) => (
            <div
              key={index}
              className="bg-white/10 backdrop-blur-lg rounded-3xl p-8 text-center hover:bg-white/20 transition-all duration-300"
            >
              <div className="text-5xl mb-5">{item.icon}</div>

              <h3 className="text-xl font-bold mb-3">
                {item.title}
              </h3>

              <p className="text-green-100">
                {item.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Whychoose;