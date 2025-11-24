import React from "react";

export default function Header() {
  return (
    <header className="bg-white shadow-sm sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">
        {/* Logo */}
        <h1 className="text-2xl font-bold text-blue-700">
          CLINI <span className="text-blue-500">LAUNCH</span>
          <sup className="text-xs text-black ml-1">™</sup>
        </h1>

        {/* Navigation */}
        <nav className="hidden md:flex space-x-8 text-gray-700 font-medium">
          <a href="#about" className="hover:text-blue-600">About us</a>
          <a href="#courses" className="hover:text-blue-600">Courses</a>
          <a href="#fees" className="hover:text-blue-600">Fees</a>
          <a href="#testimonials" className="hover:text-blue-600">Testimonials</a>
        </nav>

        {/* Button */}
        <button className="bg-blue-600 text-white font-semibold px-4 py-2 rounded-lg hover:bg-blue-700 transition-all">
          Apply Now
        </button>
      </div>
    </header>
  );
}
