import React, { useEffect, useState } from 'react';
import { supabase } from '../lib/supabase';
const Test = () => {
  return (
    <div className="p-10">
      <h1>Environment Variables Test</h1>
      <p>URL: {import.meta.env.VITE_SUPABASE_URL ? "✅ Loaded" : "❌ Not Loaded"}</p>
      <p>Key: {import.meta.env.VITE_SUPABASE_ANON_KEY ? "✅ Loaded" : "❌ Not Loaded"}</p>
    </div>
  );

const Test = () => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      const { data, error } = await supabase.from('products').select('*');
      if (error) console.error(error);
      else setProducts(data);
      setLoading(false);
    };
    fetchData();
  }, []);

  return (
    <div className="p-10">
      <h1 className="text-3xl font-bold mb-6">Supabase Connection Test</h1>
      {loading ? <p>Loading...</p> : <p>Products Found: {products.length}</p>}
    </div>
  );
};

export default Test;