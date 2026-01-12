import React from "react";
import { Link } from "react-router-dom";

export default function Navbar() {
    return (
        <header className="w-full bg-black/80 backdrop-blur-sm fixed top-0 left-0 z-50">
            <nav className="max-w-7xl mx-auto flex items-center justify-between p-4">
                {/* Logo */} 
                <Link to="/" className="flex items_center gap-2">
                  <span className="text-red-600 font-bold text 2xl tracking-wide">
                    StreamFlix
                  </span>
                </Link>

                {/* Search Input */}
                <div>
                    <input 
                    type="text" 
                    placeholder="Search movies..." 
                    className="px-4 rounded-md bg-gray-800 text-white border border-gray-700 focus:outline-none focus:border-red-500"
                    />
                </div>
            </nav>
        </header>
    )
}