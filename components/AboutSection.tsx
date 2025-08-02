
'use client';

export default function AboutSection() {
  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid md:grid-cols-2 gap-16 items-center">
          <div>
            <h2 className="text-4xl md:text-5xl font-bold text-black mb-8 leading-tight">
              About Us
            </h2>
            <p className="text-lg text-gray-600 mb-6 leading-relaxed">
              We are a passionate team of creative professionals dedicated to delivering exceptional 
              graphic design solutions. With years of experience in branding, print design, and 
              digital media, we understand the power of visual communication.
            </p>
            <p className="text-lg text-gray-600 mb-8 leading-relaxed">
              Our approach combines strategic thinking with artistic excellence, ensuring every 
              project not only looks stunning but also achieves your business objectives. We believe 
              great design should be both beautiful and functional.
            </p>
            
            <h3 className="text-2xl font-bold text-black mb-6">Tools We Use</h3>
            <div className="grid grid-cols-3 gap-6">
              <div className="text-center">
                <div className="w-12 h-12 flex items-center justify-center mx-auto mb-3">
                  <i className="ri-palette-line w-8 h-8 flex items-center justify-center text-blue-600"></i>
                </div>
                <h3 className="text-lg font-semibold text-black mb-1">Photoshop</h3>
              </div>
              <div className="text-center">
                <div className="w-12 h-12 flex items-center justify-center mx-auto mb-3">
                  <i className="ri-pencil-ruler-2-line w-8 h-8 flex items-center justify-center text-orange-500"></i>
                </div>
                <h3 className="text-lg font-semibold text-black mb-1">Illustrator</h3>
              </div>
              <div className="text-center">
                <div className="w-12 h-12 flex items-center justify-center mx-auto mb-3">
                  <i className="ri-artboard-2-line w-8 h-8 flex items-center justify-center text-green-600"></i>
                </div>
                <h3 className="text-lg font-semibold text-black mb-1">CorelDRAW</h3>
              </div>
            </div>
          </div>
          
          <div className="relative">
            <img 
              src="https://readdy.ai/api/search-image?query=professional%20creative%20team%20working%20in%20modern%20minimalist%20office%20space%2C%20black%20and%20white%20photography%20style%2C%20clean%20aesthetic%2C%20collaborative%20environment%2C%20designers%20sketching%20and%20brainstorming%2C%20contemporary%20workspace%20with%20natural%20lighting%2C%20sophisticated%20monochrome%20palette&width=600&height=700&seq=about1&orientation=portrait"
              alt="Design Hub Team"
              className="w-full h-96 object-cover object-top rounded-lg shadow-lg"
            />
            <div className="absolute -bottom-6 -right-6 bg-black text-white p-6 rounded-lg">
              <h4 className="font-semibold mb-2">5+ Years</h4>
              <p className="text-sm text-gray-300">Of Creative Excellence</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
