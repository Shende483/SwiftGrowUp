function ContactSection() {
  return (
    <section id="contact" className="py-20 bg-green-50">
      <div className="max-w-6xl mx-auto px-4">
        <h2 className="text-4xl font-bold text-center mb-10">
          Contact Us
        </h2>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          <div className="bg-white p-6 rounded-3xl shadow text-center">
            <h3 className="font-bold text-xl mb-3">📞 Phone</h3>
            <p>+91 9881037846</p>
          </div>

          <div className="bg-white p-6 rounded-3xl shadow text-center">
            <h3 className="font-bold text-xl mb-3">💬 WhatsApp</h3>
            <a
              href="https://wa.me/917972448328"
              target="_blank"
              rel="noreferrer"
              className="text-green-600 font-semibold"
            >
              Chat Now
            </a>
          </div>

          <div className="bg-white p-6 rounded-3xl shadow text-center">
            <h3 className="font-bold text-xl mb-3">📧 Email</h3>
            <p>swiftgrowup.supply@gmail.com</p>
          </div>

          <div className="bg-white p-6 rounded-3xl shadow text-center">
            <h3 className="font-bold text-xl mb-3">🕒 Business Hours</h3>
            <p>Monday – Saturday</p>
            <p>24 Hours Open</p>
          </div>
        </div>

        <div className="bg-white p-6 rounded-3xl shadow text-center mt-6">
          <h3 className="font-bold text-xl mb-3">📍 Address</h3>
          <p>Nagpur, Maharashtra, India</p>
        </div>
      </div>
    </section>
  );
}

export default ContactSection;