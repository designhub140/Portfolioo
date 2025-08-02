
'use client';

import Link from 'next/link';

export default function Header() {
  return (
    <header className="w-full bg-white border-b border-gray-200 sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-6 py-4">
        <div className="flex items-center justify-between">
          <Link href="/" className="text-2xl font-['Pacifico'] text-black">
            Design Hub
          </Link>
          
          <nav className="hidden md:flex items-center space-x-8">
            <Link href="/" className="text-black hover:text-gray-600 transition-all duration-300 cursor-pointer hover:scale-110 hover:-translate-y-1">
              Home
            </Link>
            <Link href="/portfolio" className="text-black hover:text-gray-600 transition-all duration-300 cursor-pointer hover:scale-110 hover:-translate-y-1">
              Portfolio
            </Link>
            <Link href="/about" className="text-black hover:text-gray-600 transition-all duration-300 cursor-pointer hover:scale-110 hover:-translate-y-1">
              About
            </Link>
            <Link href="/contact" className="text-black hover:text-gray-600 transition-all duration-300 cursor-pointer hover:scale-110 hover:-translate-y-1">
              Contact
            </Link>
          </nav>

          <button className="md:hidden">
            <i className="ri-menu-line w-6 h-6 flex items-center justify-center"></i>
          </button>
        </div>
      </div>
    </header>
  );
}
