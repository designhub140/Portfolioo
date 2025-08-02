
'use client';

export default function HeroSection() {
  return (
    <section 
      className="min-h-screen flex items-center justify-center relative bg-cover bg-center bg-no-repeat"
      style={{
        backgroundImage: `linear-gradient(rgba(0, 0, 0, 0.7), rgba(0, 0, 0, 0.7)), url('https://readdy.ai/api/search-image?query=minimalist%20modern%20creative%20workspace%20with%20clean%20white%20desk%2C%20professional%20graphic%20design%20tools%2C%20elegant%20black%20and%20white%20aesthetic%2C%20soft%20natural%20lighting%2C%20contemporary%20studio%20environment%2C%20sophisticated%20design%20elements%2C%20geometric%20patterns%2C%20high%20contrast%20monochrome%20palette&width=1920&height=1080&seq=hero1&orientation=landscape')`
      }}
    >
      <div className="w-full max-w-7xl mx-auto px-6">
        <div className="text-center">
          <div className="relative z-10 max-w-4xl mx-auto text-center px-4">
            <h1 className="text-5xl md:text-7xl font-bold text-white mb-4 leading-tight drop-shadow-2xl">
              Creative Design
            </h1>
            <h2 className="text-4xl md:text-6xl font-light font-serif text-white mb-6 drop-shadow-2xl">
              That Inspires
            </h2>
          </div>
          <p className="text-xl md:text-2xl text-white mb-8 max-w-3xl mx-auto leading-relaxed drop-shadow-md">
            We craft compelling visual stories that connect brands with their audiences. 
            From concept to creation, we bring your vision to life.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button className="bg-white text-black px-8 py-4 font-semibold hover:bg-gray-100 transition-colors cursor-pointer whitespace-nowrap shadow-lg">
              View Our Work
            </button>
            <button className="border-2 border-white text-white px-8 py-4 font-semibold hover:bg-white hover:text-black transition-colors cursor-pointer whitespace-nowrap shadow-lg animate-pulse">
              Let's Work Together
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
