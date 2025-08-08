// components/Nav.jsx
import React from "react";

const Nav = () => {
  return (
    <nav className="sticky top-0 z-50 bg-court-darkest py-4 px-6 shadow-lg">
      <div className="container mx-auto flex items-center justify-between">
        <div className="text-white font-bold text-xl">
          CourtCalendar<span className="text-court-base">.ng</span>
        </div>

        <div className="hidden md:flex space-x-8">
          <a
            href="#"
            className="text-white hover:text-court-base hover:underline transition-all"
          >
            Features
          </a>
          <a
            href="#"
            className="text-white hover:text-court-base hover:underline transition-all"
          >
            How It Works
          </a>
          <a
            href="#"
            className="text-white hover:text-court-base hover:underline transition-all"
          >
            Pricing
          </a>
          <a
            href="#"
            className="text-white hover:text-court-base hover:underline transition-all"
          >
            Contact
          </a>
          <a
            href="#"
            className="text-white hover:text-court-base hover:underline transition-all"
          >
            Login
          </a>
        </div>

        <button className="md:hidden text-white">
          <svg
            xmlns="http://www.w3.org/2000/svg"
            className="h-6 w-6"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M4 6h16M4 12h16M4 18h16"
            />
          </svg>
        </button>
      </div>
    </nav>
  );
};

export default Nav;
