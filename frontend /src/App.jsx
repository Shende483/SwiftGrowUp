import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';

import Home from './pages/Home';
import Products from './pages/Products';
import About from './pages/About';
import Contact from './pages/Contact';
import Track from './pages/Track';
import PlaceOrder from './pages/PlaceOrder';
import TestConnection from './pages/TestConnection';   // ← हा लाइन जोडला

// Floating WhatsApp Component
import FloatingWhatsApp from './components/FloatingWhatsApp';

function App() {
  const whatsappNumber = "7972448328";

  const openWhatsAppWithMessage = (customMessage = "") => {
    const defaultMsg = "Namaste%20%F0%9F%91%8B%0A%0A*SwiftGrowUp%20Wholesale%20Supply*%0A%0AI%20want%20to%20know%20the%20best%20wholesale%20prices.";
    const message = customMessage || defaultMsg;
    window.open(`https://wa.me/${whatsappNumber}?text=${message}`, '_blank');
  };

  return (
    <Router>
      <div className="min-h-screen bg-white font-sans">
        <Routes>
          <Route path="/" element={<Home openWhatsAppWithMessage={openWhatsAppWithMessage} />} />
          <Route path="/products" element={<Products />} />
          <Route path="/about" element={<About />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/track" element={<Track />} />
          <Route path="/placeorder" element={<PlaceOrder />} />
          <Route path="/test-connection" element={<TestConnection />} />
        </Routes>

        <FloatingWhatsApp whatsappNumber={whatsappNumber} />
      </div>
    </Router>
  );
}

export default App;