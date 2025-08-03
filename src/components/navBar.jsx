import { Link } from "react-router-dom";
import { useState } from "react";
import { HiMenu, HiX } from "react-icons/hi";

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className="w-full bg-[#284577]  shadow-md px-4 py-3 text-white fixed top-0 z-50">
      <div className="flex justify-between items-center max-w-7xl mx-auto">
        {/* Logo */}
        <Link to="/" className="text-2xl font-bold">
          RealEstatePro
        </Link>

        {/* Desktop Links */}
        <div className="hidden md:flex gap-6 text-sm md:text-base items-center">
          <Link to="/">Home</Link>
          <Link to="/about-us">About Us</Link>
          <Link to="/property-list">Property List</Link>
          <Link to="/contact-us">Contact Us</Link>
        </div>

        {/* User actions (Login/Register) */}
        <div className="hidden md:flex gap-4 text-sm md:text-base items-center">
          <Link to="/login">Login</Link>
          <Link to="/register">Register</Link>
        </div>

        {/* Mobile Menu Button */}
        <button
          className="md:hidden focus:outline-none"
          onClick={() => setIsOpen(!isOpen)}
        >
          {isOpen ? <HiX size={28} /> : <HiMenu size={28} />}
        </button>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="md:hidden mt-4 bg-black bg-opacity-80 rounded-lg p-4 space-y-3 space-x-3 text-center text-sm ">
          <Link to="/" onClick={() => setIsOpen(false)}>
            Home
          </Link>
          <Link to="/about-us" onClick={() => setIsOpen(false)}>
            About Us
          </Link>
          <Link to="/property-list" onClick={() => setIsOpen(false)}>
            Property List
          </Link>
          <Link to="/contact-us" onClick={() => setIsOpen(false)}>
            Contact Us
          </Link>
          <div className="border-t pt-3">
            <Link to="/login" onClick={() => setIsOpen(false)}>
              Login
            </Link>
            <Link to="/register" onClick={() => setIsOpen(false)}>
              Register
            </Link>
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
