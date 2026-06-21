import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Menu, X, ChevronLeft, ChevronRight } from 'lucide-react';
import heroImage from '../assets/hero-image.png';

const Home = ({ openWhatsAppWithMessage }) => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [currentSlide, setCurrentSlide] = useState(0);
  const [openFAQ, setOpenFAQ] = useState(null);

  const openCall = () => window.open('tel:+917972448328', '_blank');

  const reviews = [
    { 
      name: "Shubham Hatwar", 
      location: "Kuhi, Nagpur, Maharashtra", 
      text: "Best wholesale rates and timely delivery.", 
      photo: "rahul-verma.jpg" 
    },
    { 
      name: "Vilas Pudke", 
      location: "Chipdi, Kuhi, Nagpur", 
      text: "Quality products aur service bahut acchi hai.", 
      photo: "anjali-patel.jpg" 
    },
    { 
      name: "Gopal Vaidya", 
      location: "Pune, Maharashtra", 
      text: "Long term partnership ke liye best.", 
      photo: "karan-mehta.jpg" 
    },
    { 
      name: "Priya Sharma", 
      location: "Mumbai, Maharashtra", 
      text: "Fresh quality and rich green color.", 
      photo: "priya-sharma.jpg" 
    }
  ];

  // Auto Slider
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % reviews.length);
    }, 4500);
    return () => clearInterval(interval);
  }, [reviews.length]);

  const nextSlide = () => setCurrentSlide((prev) => (prev + 1) % reviews.length);
  const prevSlide = () => setCurrentSlide((prev) => (prev - 1 + reviews.length) % reviews.length);

  const toggleFAQ = (index) => {
    setOpenFAQ(openFAQ === index ? null : index);
  };

  return (
    <>
      {/* Modern Navbar */}
      <nav className="bg-gradient-to-r from-green-800 to-emerald-800 text-white sticky top-0 z-50 shadow-xl">
        <div className="max-w-7xl mx-auto px-6 py-5 flex justify-between items-center">
          <div className="flex items-center gap-4">
            <img src="/logo.jpeg" alt="Logo" className="h-20 md:h-24 w-auto object-contain drop-shadow-lg" />
            <div className="hidden sm:block">
              <div className="font-bold text-xl tracking-tight">SwiftGrowUp</div>
              <div className="text-xs text-green-200 -mt-1">WHOLESALE SUPPLY</div>
            </div>
          </div>

          <div className="hidden md:flex gap-10 text-lg font-medium">
            <Link to="/" className="hover:text-yellow-300 transition">Home</Link>
            <Link to="/products" className="hover:text-yellow-300 transition">Products</Link>
            <Link to="/about" className="hover:text-yellow-300 transition">About Us</Link>
            <Link to="/contact" className="hover:text-yellow-300 transition">Contact</Link>
            <Link to="/track" className="hover:text-yellow-300 transition">Track Order</Link>
            <Link to="/placeorder" className="hover:text-yellow-300 transition">Place Order</Link>
          </div>

          <div className="flex items-center gap-4">
            <button
              onClick={openWhatsAppWithMessage}
              className="bg-white text-green-800 px-7 py-3 rounded-full font-semibold flex items-center gap-2 hover:bg-yellow-300 hover:text-green-800 transition-all shadow-lg"
            >
              📱 WhatsApp
            </button>
            <button onClick={() => setIsMenuOpen(!isMenuOpen)} className="md:hidden text-white p-2">
              {isMenuOpen ? <X size={28} /> : <Menu size={28} />}
            </button>
          </div>
        </div>

        {isMenuOpen && (
          <div className="md:hidden bg-green-900 py-8 border-t border-green-700">
            <div className="flex flex-col text-center text-xl font-medium space-y-8">
              <Link to="/" onClick={() => setIsMenuOpen(false)} className="hover:text-yellow-300">Home</Link>
              <Link to="/products" onClick={() => setIsMenuOpen(false)} className="hover:text-yellow-300">Products</Link>
              <Link to="/about" onClick={() => setIsMenuOpen(false)} className="hover:text-yellow-300">About Us</Link>
              <Link to="/contact" onClick={() => setIsMenuOpen(false)} className="hover:text-yellow-300">Contact</Link>
            </div>
          </div>
        )}
      </nav>

      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center bg-gradient-to-br from-green-900 via-emerald-800 to-teal-900 text-white overflow-hidden">
        <div className="absolute inset-0 bg-black/50"></div>
        <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-2 gap-12 items-center relative z-10 pt-20 pb-20">
          <div className="space-y-8">
            <div className="inline-flex items-center gap-3 bg-white/20 backdrop-blur-md px-6 py-3 rounded-full text-sm font-medium">
              <span className="animate-pulse">●</span> 500+ Retailers Trust Us
            </div>
            <h1 className="text-6xl md:text-7xl font-bold leading-tight tracking-tight">
              Maharashtra's Most Trusted<br />
              <span className="text-yellow-300">FMCG Wholesale Supplier</span>
            </h1>
            <p className="text-2xl text-green-100">Aapka Vishwas, Hamari Seva</p>
            <p className="text-xl text-gray-200 max-w-lg">
              Highest quality products at unbeatable wholesale prices with on-time delivery across Maharashtra & India.
            </p>
            <div className="flex flex-wrap gap-5 pt-4">
              <button
                onClick={openWhatsAppWithMessage}
                className="bg-yellow-300 hover:bg-yellow-200 text-green-900 font-bold text-xl px-12 py-6 rounded-3xl flex items-center gap-3 transition-all hover:scale-105 shadow-2xl"
              >
                💬 Order Now on WhatsApp
              </button>
              <button
                onClick={openCall}
                className="border-2 border-white/80 hover:bg-white hover:text-green-900 font-bold text-xl px-10 py-6 rounded-3xl transition-all hover:scale-105"
              >
                📞 Call Now
              </button>
            </div>
          </div>

          <div className="relative flex justify-center">
            <img
              src={heroImage}
              alt="SwiftGrowUp Wholesale"
              className="rounded-3xl shadow-2xl w-full md:w-[110%] lg:w-[120%] border-8 border-white/30 animate-float hover:scale-105 transition-transform duration-700"
            />
          </div>
        </div>
      </section>

      {/* Why Retailers Love Us */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-5xl md:text-6xl font-bold text-gray-900">Why Retailers Love Us</h2>
            <p className="text-xl text-gray-600 mt-4">Trusted by hundreds of kirana stores across Maharashtra</p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              { icon: "🚀", title: "Lightning Delivery", desc: "Time-pe delivery to every village" },
              { icon: "💰", title: "Lowest Prices", desc: "Market se bhi sasta guarantee" },
              { icon: "✅", title: "100% Original", desc: "Branded & Trusted Products" },
              { icon: "🤝", title: "Long Term Trust", desc: "Growing together since years" },
            ].map((item, i) => (
              <div key={i} className="group bg-white border border-gray-100 rounded-3xl p-10 hover:shadow-2xl hover:border-green-300 transition-all duration-500 hover:-translate-y-4">
                <div className="text-7xl mb-8 group-hover:scale-110 transition-transform">{item.icon}</div>
                <h3 className="text-2xl font-bold text-gray-900 mb-4">{item.title}</h3>
                <p className="text-gray-600 text-lg">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Product Categories */}
      <section className="py-24 bg-gradient-to-br from-slate-50 via-white to-emerald-50">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-5xl md:text-6xl font-bold bg-gradient-to-r from-gray-900 via-emerald-700 to-green-700 bg-clip-text text-transparent mb-4">
              Our Product Categories
            </h2>
            <p className="text-xl text-gray-600">Premium quality FMCG products at best wholesale prices</p>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-8">
            {[
              { emoji: "🍪", name: "Biscuits", desc: "Parle-G, Britannia, Sunfeast & more" },
              { emoji: "🥟", name: "Namkeen", desc: "Haldiram's, Kurkure, Lays" },
              { emoji: "🫖", name: "Tea", desc: "Tata Tea, Taj Mahal, Red Label" },
              { emoji: "🛢️", name: "Oil", desc: "Fortune, Sundrop, Saffola" },
              { emoji: "🧺", name: "Detergent", desc: "Surf Excel, Tide, Ariel" },
              { emoji: "🧼", name: "Soap", desc: "Lux, Dove, Lifebuoy" },
              { emoji: "🧴", name: "Shampoo", desc: "Clinic Plus, Head & Shoulders" },
              { emoji: "🏠", name: "Daily Use", desc: "Toothpaste, Hair Oil & more" },
            ].map((item, i) => (
              <div key={i} className="group bg-white rounded-3xl p-8 text-center hover:shadow-xl hover:-translate-y-3 transition-all border hover:border-green-200">
                <div className="text-7xl mb-6 group-hover:scale-125 transition-transform duration-300">{item.emoji}</div>
                <h3 className="text-2xl font-bold text-gray-900 mb-2">{item.name}</h3>
                <p className="text-gray-500 text-sm">{item.desc}</p>
              </div>
            ))}
          </div>

          <div className="text-center mt-16">
            <Link to="/products" className="inline-flex items-center gap-3 bg-green-600 hover:bg-green-700 text-white px-12 py-5 rounded-3xl font-semibold text-lg transition-all">
              View All Products →
            </Link>
          </div>
        </div>
      </section>

      {/* Testimonials - Fixed */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-6">
          <h2 className="text-5xl font-bold text-center mb-16">What Our Retailers Say</h2>
          
          <div className="relative max-w-4xl mx-auto">
            <div className="overflow-hidden rounded-3xl shadow-2xl">
              <div className="flex transition-transform duration-700 ease-in-out" style={{ transform: `translateX(-${currentSlide * 100}%)` }}>
                {reviews.map((review, i) => (
                  <div key={i} className="min-w-full bg-gradient-to-br from-gray-50 to-white p-12">
                    <div className="flex flex-col md:flex-row items-center gap-10">
                      <div className="flex-shrink-0">
                        <img
                          src={`/customers/${review.photo}`}
                          alt={review.name}
                          className="w-32 h-32 md:w-40 md:h-40 rounded-2xl object-cover border-4 border-green-600 shadow-lg"
                          onError={(e) => {
                            e.target.onerror = null;
                            e.target.src = "https://placehold.co/400x400/4ade80/166534?text=👤";
                          }}
                        />
                      </div>
                      <div className="flex-1 text-center md:text-left">
                        <div className="text-yellow-500 text-5xl mb-4">★★★★★</div>
                        <p className="text-xl italic text-gray-700 mb-6">"{review.text}"</p>
                        <p className="font-bold text-2xl">{review.name}</p>
                        <p className="text-green-600">{review.location}</p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <button onClick={prevSlide} className="absolute -left-5 top-1/2 -translate-y-1/2 bg-white p-4 rounded-full shadow-xl hover:bg-green-50 transition">
              <ChevronLeft size={32} />
            </button>
            <button onClick={nextSlide} className="absolute -right-5 top-1/2 -translate-y-1/2 bg-white p-4 rounded-full shadow-xl hover:bg-green-50 transition">
              <ChevronRight size={32} />
            </button>

            <div className="flex justify-center gap-3 mt-10">
              {reviews.map((_, i) => (
                <button 
                  key={i} 
                  onClick={() => setCurrentSlide(i)} 
                  className={`w-4 h-4 rounded-full transition-all ${currentSlide === i ? 'bg-green-700 scale-125' : 'bg-gray-300'}`} 
                />
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-24 bg-gradient-to-br from-emerald-50 via-white to-green-50">
        <div className="max-w-4xl mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-5xl font-bold text-gray-900 mb-4">Frequently Asked Questions</h2>
            <p className="text-xl text-gray-600">Everything you need to know</p>
          </div>

          <div className="space-y-4">
            {[
              { q: "Minimum order quantity किती आहे?", a: "Minimum order ₹5000 ते ₹10,000 पर्यंत आहे (product नुसार)." },
              { q: "Delivery किती दिवसात होते?", a: "Maharashtra मधील गावांमध्ये 1 ते 3 दिवसात डिलिव्हरी होते." },
              { q: "Village shops ला supply करता का?", a: "हो, आम्ही कोणत्याही गावात डिलिव्हरी करतो." },
              { q: "Payment options काय आहेत?", a: "Cash, UPI, Bank Transfer, PhonePe, Google Pay उपलब्ध आहेत." },
            ].map((faq, index) => (
              <div key={index} className="bg-white rounded-3xl shadow-sm border">
                <button 
                  onClick={() => toggleFAQ(index)} 
                  className="w-full text-left px-8 py-7 flex justify-between items-center hover:bg-gray-50 rounded-3xl"
                >
                  <span className="font-medium text-lg">{faq.q}</span>
                  <span className={`text-3xl transition-transform ${openFAQ === index ? 'rotate-180' : ''}`}>↓</span>
                </button>
                {openFAQ === index && (
                  <div className="px-8 pb-8 text-gray-600">{faq.a}</div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="bg-gradient-to-br from-green-700 via-emerald-700 to-teal-800 py-28 text-white text-center">
        <div className="max-w-4xl mx-auto px-6">
          <h2 className="text-5xl md:text-6xl font-bold mb-6">Ready to Grow Your Business?</h2>
          <p className="text-2xl text-green-100 mb-10">Join 500+ successful retailers today</p>
          <button
            onClick={openWhatsAppWithMessage}
            className="bg-white text-green-800 font-bold text-2xl px-16 py-8 rounded-3xl hover:scale-105 transition-all shadow-2xl"
          >
            💬 Start Ordering on WhatsApp Now
          </button>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-950 text-gray-300 py-20">
        <div className="max-w-7xl mx-auto px-6 text-center">
          <p className="text-3xl font-bold mb-2">SwiftGrowUp Wholesale Supply</p>
          <p className="text-green-400 text-xl">Aapka Vishwas, Hamari Seva</p>
          <div className="mt-10 text-gray-500">
            © 2026 SwiftGrowUp Wholesale Supply. All Rights Reserved.
          </div>
        </div>
      </footer>
    </>
  );
};

export default Home;