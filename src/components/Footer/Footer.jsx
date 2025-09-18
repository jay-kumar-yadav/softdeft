import React from "react";
import { FaFacebookF, FaTwitter } from "react-icons/fa";

const Footer = () => {
  return (
    <footer className="bg-blue-100 text-gray-700">
      <div className="max-w-7xl mx-auto px-6 py-12 space-y-10">

        {/* -------- Row 1 -------- */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* Logo & About */}
          <div>
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 flex items-center justify-center bg-white rounded-md shadow-sm">
                <span className="text-blue-600 font-bold">E</span>
              </div>
              <h2 className="text-xl font-semibold">E-Comm</h2>
            </div>
            <p className="mt-4 text-sm leading-relaxed">
              Lorem Ipsum is simply dummy text of the printing and typesetting
              industry. Lorem Ipsum has been the industry's standard dummy text
              ever since.
            </p>
          </div>

          {/* Follow Us */}
          <div>
            <h3 className="font-semibold mb-4">Follow Us</h3>
            <p className="text-sm mb-4">
              Since the 1500s, when an unknown printer took a galley of type and scrambled.
            </p>
            <div className="flex space-x-3">
              <a href="#" aria-label="facebook" className="p-2 bg-white rounded-full shadow-sm hover:bg-gray-100">
                <FaFacebookF />
              </a>
              <a href="#" aria-label="twitter" className="p-2 bg-white rounded-full shadow-sm hover:bg-gray-100">
                <FaTwitter />
              </a>
            </div>
          </div>

          {/* Contact Us */}
          <div>
            <h3 className="font-semibold mb-4">Contact Us</h3>
            <p className="text-sm leading-relaxed">
              E-Comm, 4578 <br />
              Marmora Road, <br />
              Glasgow D04 89GR
            </p>
          </div>
        </div>

        {/* -------- Row 2 -------- */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
          {/* Information */}
          <div>
            <h3 className="font-semibold mb-4">Information</h3>
            <ul className="space-y-2 text-sm">
              <li><a href="#" className="hover:text-blue-600">About Us</a></li>
              <li><a href="#" className="hover:text-blue-600">Information</a></li>
              <li><a href="#" className="hover:text-blue-600">Privacy Policy</a></li>
              <li><a href="#" className="hover:text-blue-600">Terms & Conditions</a></li>
            </ul>
          </div>

          {/* Service */}
          <div>
            <h3 className="font-semibold mb-4">Service</h3>
            <ul className="space-y-2 text-sm">
              <li><a href="#" className="hover:text-blue-600">Shipping & Delivery</a></li>
              <li><a href="#" className="hover:text-blue-600">Returns & Exchanges</a></li>
              <li><a href="#" className="hover:text-blue-600">Order Tracking</a></li>
              <li><a href="#" className="hover:text-blue-600">Customer Support</a></li>
            </ul>
          </div>

          {/* My Account */}
          <div>
            <h3 className="font-semibold mb-4">My Account</h3>
            <ul className="space-y-2 text-sm">
              <li><a href="#" className="hover:text-blue-600">My Orders</a></li>
              <li><a href="#" className="hover:text-blue-600">Wishlist</a></li>
              <li><a href="#" className="hover:text-blue-600">Account Details</a></li>
              <li><a href="#" className="hover:text-blue-600">Help Center</a></li>
            </ul>
          </div>

          {/* Our Offers */}
          <div>
            <h3 className="font-semibold mb-4">Our Offers</h3>
            <ul className="space-y-2 text-sm">
              <li><a href="#" className="hover:text-blue-600">About Us</a></li>
              <li><a href="#" className="hover:text-blue-600">Information</a></li>
              <li><a href="#" className="hover:text-blue-600">Privacy Policy</a></li>
              <li><a href="#" className="hover:text-blue-600">Terms & Conditions</a></li>
            </ul>
          </div>
        </div>

        {/* -------- Bottom Bar -------- */}
        <div className="border-t border-gray-300 pt-4 flex flex-col md:flex-row justify-between items-center">
          <p className="text-sm text-gray-600">
            © 2025 Ecommerce theme by www.bisenbaev.com
          </p>
          <div className="flex space-x-4 mt-3 md:mt-0">
            <img src="https://upload.wikimedia.org/wikipedia/commons/0/04/Mastercard-logo.png" alt="Mastercard" className="h-6" />
            <img src="https://upload.wikimedia.org/wikipedia/commons/b/b5/PayPal.svg" alt="PayPal" className="h-6" />
            <img src="https://upload.wikimedia.org/wikipedia/commons/4/41/Visa_Logo.png" alt="Visa" className="h-6" />
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
