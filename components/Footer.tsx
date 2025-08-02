'use client';

export default function Footer() {
  return (
    <footer className="bg-black text-white py-16">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid md:grid-cols-4 gap-8">
          <div className="md:col-span-2">
            <h3 className="text-2xl font-['Pacifico'] mb-4">Design Hub</h3>
            <p className="text-gray-300 mb-6 leading-relaxed">
              A creative freelancing agency specializing in graphic design, branding, and visual identity. 
              We transform ideas into compelling visual stories that captivate and inspire.
            </p>
            <div className="flex space-x-4">
              <div className="w-10 h-10 bg-white/10 rounded-full flex items-center justify-center cursor-pointer hover:bg-white/20 transition-colors">
                <i className="ri-instagram-line w-5 h-5 flex items-center justify-center"></i>
              </div>
              <div className="w-10 h-10 bg-white/10 rounded-full flex items-center justify-center cursor-pointer hover:bg-white/20 transition-colors">
                <i className="ri-twitter-line w-5 h-5 flex items-center justify-center"></i>
              </div>
              <div className="w-10 h-10 bg-white/10 rounded-full flex items-center justify-center cursor-pointer hover:bg-white/20 transition-colors">
                <i className="ri-dribbble-line w-5 h-5 flex items-center justify-center"></i>
              </div>
            </div>
          </div>
          
          <div>
            <h4 className="font-semibold mb-4">Services</h4>
            <ul className="space-y-2 text-gray-300">
              <li className="cursor-pointer hover:text-white transition-colors">Brand Identity</li>
              <li className="cursor-pointer hover:text-white transition-colors">Logo Design</li>
              <li className="cursor-pointer hover:text-white transition-colors">Print Design</li>
              <li className="cursor-pointer hover:text-white transition-colors">Digital Design</li>
            </ul>
          </div>
          
          <div>
            <h4 className="font-semibold mb-4">Contact</h4>
            <div className="space-y-2 text-gray-300">
              <p>hello@designhub.com</p>
              <p>+1 (555) 123-4567</p>
              <p>New York, NY</p>
            </div>
          </div>
        </div>
        
        <div className="border-t border-gray-800 mt-12 pt-8 text-center text-gray-400">
          <p>&copy; 2024 Design Hub. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}