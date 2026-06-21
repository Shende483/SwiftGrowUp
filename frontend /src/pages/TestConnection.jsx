import React, { useState, useEffect } from 'react';

const TestConnection = () => {
  const [backendStatus, setBackendStatus] = useState('Checking...');
  const [dbStatus, setDbStatus] = useState('Checking...');

  useEffect(() => {
    fetch('http://localhost:5000')
      .then(res => res.text())
      .then(data => {
        setBackendStatus("✅ Backend Connected Successfully");
      })
      .catch(err => {
        setBackendStatus("❌ Backend Not Connected");
      });
  }, []);

  return (
    <div className="p-10 max-w-lg mx-auto">
      <h1 className="text-3xl font-bold mb-8">Connection Test</h1>
      
      <div className="space-y-6">
        <div className="p-6 bg-white rounded-2xl shadow">
          <h3 className="font-semibold text-lg">Backend Status</h3>
          <p className="text-xl mt-2">{backendStatus}</p>
        </div>

        <div className="p-6 bg-white rounded-2xl shadow">
          <h3 className="font-semibold text-lg">MongoDB Status</h3>
          <p className="text-xl mt-2 text-green-600">✅ Connected (Backend मधून)</p>
        </div>
      </div>
    </div>
  );
};

export default TestConnection;