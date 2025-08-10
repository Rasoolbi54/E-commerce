import React from "react";
import { FaMapMarkerAlt, FaEnvelope, FaPhone } from "react-icons/fa";

function Footer() {
  const handleSubmit = (e) => {
    e.preventDefault();
    // Optional: Add fake subscribe success alert
    alert("Thanks for subscribing! 🎉");
  };

  return (
    <footer className="bg-[#670D2F] text-white py-20 px-4 font-libre">
      <div className="max-w-6xl mx-auto grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-10">
        {/* Get in Touch */}
        <div>
          <h3 className="text-lg font-semibold mb-4">Get in touch</h3>
          <div className="flex items-start gap-2 mb-2">
            <FaMapMarkerAlt className="mt-1" />
            <p className="text-sm leading-relaxed">
              123 Fashion Street,<br />
              Midtown, New York 10001
            </p>
          </div>
          <div className="flex items-center gap-2 mb-2">
            <FaEnvelope />
            <p className="text-sm">support@fakestore.com</p>
          </div>
          <div className="flex items-center gap-2">
            <FaPhone />
            <p className="text-sm">+1 (555) 123-4567</p>
          </div>
        </div>

        {/* Useful Links */}
        <div>
          <h3 className="text-lg font-semibold mb-4">Useful links</h3>
          <ul className="space-y-2 text-sm">
            <li>About Us</li>
            <li>Return & Refund Policy</li>
            <li>Privacy Policy</li>
            <li>Terms Of Service</li>
            <li>FAQ's</li>
            <li>Contact Us</li>
            <li>Shipping Policy</li>
            <li>Track Your Order</li>
          </ul>
        </div>

        {/* Information */}
        <div>
          <h3 className="text-lg font-semibold mb-4">Information</h3>
          <ul className="space-y-2 text-sm">
            <li>Gift Cards</li>
            <li>Store Locator</li>
            <li>Special Offers</li>
            <li>Style Guide</li>
          </ul>
        </div>

        {/* Newsletter Signup */}
        <div>
          <h3 className="text-lg font-semibold mb-4">Newsletter Signup</h3>
          <p className="text-sm mb-4">
            Subscribe to our newsletter and get <br />
            10% off your first purchase
          </p>
          <form
            className="flex flex-col sm:flex-row items-stretch"
            onSubmit={handleSubmit}
          >
            <input
              type="email"
              placeholder="Your email address"
              className="w-full px-4 text-center md:text-start py-2 rounded-t-full sm:rounded-l-full sm:rounded-tr-none bg-[#670D2F] border border-white text-white placeholder:text-gray-300 outline-none"
              required
            />
            <button
              type="submit"
              className="bg-black text-white font-semibold px-5 py-2 rounded-b-full sm:rounded-r-full sm:rounded-bl-none mt-2 sm:mt-0"
            >
              Subscribe
            </button>
          </form>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
