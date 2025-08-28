"use client"
import Link from "next/link"
import { FaFacebook, FaInstagram, FaTwitter, FaYoutube } from "react-icons/fa"

export default function Footer() {
  return (
    <footer className="bg-black text-white px-6 md:px-12 py-8">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-6">
        {/* Brand / About */}
        <div>
          <h2 className="text-2xl font-bold mb-2">HomeMade Eats</h2>
          <p className="text-gray-400 text-sm">
            Delicious home-cooked meals made with love and fresh ingredients. 
            Bringing the taste of tradition straight to your table.
          </p>
        </div>

        {/* Quick Links */}
        <div>
          <h2 className="text-xl font-semibold mb-2">Quick Links</h2>
          <ul className="space-y-2 text-gray-400">
            <li><Link href="/" className="hover:text-white">Home</Link></li>
            <li><Link href="/menu" className="hover:text-white">Menu</Link></li>
            <li><Link href="/about" className="hover:text-white">About</Link></li>
            <li><Link href="/contact" className="hover:text-white">Contact</Link></li>
          </ul>
        </div>

        {/* Social Links */}
        <div>
          <h2 className="text-xl font-semibold mb-2">Follow Us</h2>
          <div className="flex gap-4 text-2xl text-gray-400">
            <a href="https://facebook.com" target="_blank" className="hover:text-blue-500"><FaFacebook /></a>
            <a href="https://instagram.com" target="_blank" className="hover:text-pink-500"><FaInstagram /></a>
            <a href="https://twitter.com" target="_blank" className="hover:text-sky-500"><FaTwitter /></a>
            <a href="https://youtube.com" target="_blank" className="hover:text-red-500"><FaYoutube /></a>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="text-center text-gray-500 text-sm mt-6 border-t border-gray-800 pt-4">
        © {new Date().getFullYear()} HomeMade Eats. All Rights Reserved.
      </div>
    </footer>
  )
}
