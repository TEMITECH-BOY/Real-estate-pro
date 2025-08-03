// src/pages/Success.jsx
import React from "react";

export default function Success() {
  return (
    <div className="flex flex-col items-center justify-center min-h-screen">
      <h1 className="text-3xl font-bold text-green-600 mb-4">Payment Successful 🎉</h1>
      <p className="text-gray-700">Thank you for your purchase!</p>
      <a href="/" className="mt-4 text-orange-500 underline">Go back to home</a>
    </div>
  );
}
