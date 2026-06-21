import React, { useState } from 'react';

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    message: ''
  });
  const [loading, setLoading] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    
    if (!formData.name || !formData.phone || !formData.message) {
      alert("सर्व फील्ड्स भरणे आवश्यक आहे!");
      return;
    }

    setLoading(true);

    // WhatsApp वर Silent मेसेज पाठवा (VS Code बंद होणार नाही)
    const whatsappMessage = 
      `*New Inquiry - SwiftGrowUp*%0A%0A` +
      `*Name:* ${formData.name}%0A` +
      `*Phone:* ${formData.phone}%0A` +
      `*Message:* ${formData.message}%0A%0A` +
      `Time: ${new Date().toLocaleString()}`;

    // WhatsApp उघडा
    window.open(`https://wa.me/7972448328?text=${whatsappMessage}`, '_blank');

    alert("✅ Inquiry WhatsApp वर पाठवली गेली आहे!");

    // Form Clear
    setFormData({ name: '', phone: '', message: '' });
    setSubmitted(true);
    setLoading(false);

    // Success message 5 सेकंदानंतर hide होईल
    setTimeout(() => setSubmitted(false), 5000);
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <section className="bg-gradient-to-br from-green-700 to-emerald-800 text-white py-24">
        <div className="max-w-5xl mx-auto px-6 text-center">
          <h1 className="text-6xl md:text-7xl font-bold mb-6">Contact Us</h1>
          <p className="text-2xl text-green-100">We are always happy to help you</p>
        </div>
      </section>

      <div className="max-w-6xl mx-auto px-6 py-20">
        <div className="grid md:grid-cols-2 gap-12">

          {/* Left Side */}
          <div className="space-y-10">
            <h2 className="text-4xl font-bold text-green-700">Get In Touch</h2>

            <a href="https://wa.me/7972448328" target="_blank" rel="noreferrer" 
               className="flex items-center gap-6 bg-white p-8 rounded-3xl shadow-md hover:shadow-xl transition-all hover:scale-105">
              <div className="text-5xl">💬</div>
              <div>
                <p className="text-2xl font-semibold">WhatsApp</p>
                <p className="text-green-600 text-xl">+91 7972448328</p>
              </div>
            </a>

            <a href="tel:+917972448328" className="flex items-center gap-6 bg-white p-8 rounded-3xl shadow-md hover:shadow-xl transition-all hover:scale-105">
              <div className="text-5xl">📞</div>
              <div>
                <p className="text-2xl font-semibold">Call Us</p>
                <p className="text-green-600 text-xl">+91 7972448328</p>
              </div>
            </a>
          </div>

          {/* Right Side Form */}
          <div className="bg-white rounded-3xl shadow-xl p-10">
            <h3 className="text-3xl font-bold mb-8 text-center text-gray-800">Send Your Inquiry</h3>

            {submitted && (
              <div className="mb-6 p-4 bg-green-100 border border-green-300 text-green-700 rounded-2xl text-center font-medium">
                ✅ Inquiry WhatsApp वर पाठवली गेली आहे!
              </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-6">
              <input
                type="text"
                name="name"
                placeholder="Your Full Name"
                value={formData.name}
                onChange={handleChange}
                required
                className="w-full border border-gray-300 p-4 rounded-2xl focus:outline-none focus:border-green-500"
              />

              <input
                type="tel"
                name="phone"
                placeholder="Phone Number"
                value={formData.phone}
                onChange={handleChange}
                required
                className="w-full border border-gray-300 p-4 rounded-2xl focus:outline-none focus:border-green-500"
              />

              <textarea
                name="message"
                rows="5"
                placeholder="Your Requirement / Message"
                value={formData.message}
                onChange={handleChange}
                required
                className="w-full border border-gray-300 p-4 rounded-2xl focus:outline-none focus:border-green-500"
              />

              <button
                type="submit"
                disabled={loading}
                className="w-full bg-green-600 hover:bg-green-700 disabled:bg-gray-400 text-white font-bold py-4 rounded-2xl text-lg transition-all"
              >
                {loading ? 'Sending...' : 'Submit Inquiry'}
              </button>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Contact;