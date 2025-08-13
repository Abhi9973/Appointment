import React from 'react';
const About = () => {
  return (
    <div className="min-h-screen bg-gray-50 px-6 py-10 text-gray-800 pt-20">
      <div className="max-w-4xl mx-auto">
        <h1 className="text-4xl font-bold text-center text-blue-600 mb-6">About Us</h1>

        <p className="text-lg mb-4">
          Welcome to <span className="font-semibold text-blue-500">Apointix</span> — your digital gateway to convenient and quick healthcare services.
        </p>

        <h2 className="text-2xl font-semibold mt-6 mb-2 text-gray-700">Who We Are</h2>
        <p className="mb-4">
          We are a modern healthcare platform designed to help you connect with verified doctors effortlessly. Whether you're booking a general consultation or looking for a specialist, we make it easy and secure.
        </p>

        <h2 className="text-2xl font-semibold mt-6 mb-2 text-gray-700">What We Offer</h2>
        <ul className="list-disc list-inside mb-4">
          <li>Instant doctor appointment bookings</li>
          <li>AI-powered assistant to help with navigation and medical queries</li>
          <li>User-friendly and mobile-responsive interface</li>
          <li>Secure and confidential patient information handling</li>
        </ul>

        <h2 className="text-2xl font-semibold mt-6 mb-2 text-gray-700">AI Assistant – Your Smart Health Companion</h2>
        <p className="mb-4">
          Our built-in AI assistant is available 24/7 to:
        </p>
        <ul className="list-disc list-inside mb-4">
          <li>Answer general health-related questions</li>
          <li>Recommend doctor specialties based on symptoms</li>
          <li>Assist with platform navigation and usage</li>
        </ul>

        <h2 className="text-2xl font-semibold mt-6 mb-2 text-gray-700">Our Mission</h2>
        <p className="mb-4">
          To simplify healthcare access by combining technology, smart automation, and human touch. We aim to make healthcare stress-free, smart, and accessible for all.
        </p>

        <p className="text-center text-sm text-gray-500 mt-10">
          © {new Date().getFullYear()} Apointix. All rights reserved.
        </p>
      </div>
    </div>
  );
};

export default About;
