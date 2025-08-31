import React from 'react';
import { Routes, Route, Link } from 'react-router-dom';

function Home() {
  return (
    <div className="max-w-4xl mx-auto p-6">
      <h1 className="text-3xl font-bold mb-4">Nike — demo storefront</h1>
      <p>This is the frontend dev server running (Vite + React + Tailwind).</p>
      <Link to="/products" className="text-blue-600">View products (placeholder)</Link>
    </div>
  );
}

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/products" element={<div className="p-6">Product listing placeholder</div>} />
    </Routes>
  );
}
