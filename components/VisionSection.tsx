'use client';

export default function VisionSection() {
  return (
    <section className="py-20 bg-black text-white">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-8 leading-tight">
            Our Vision
          </h2>
          <p className="text-xl text-gray-300 max-w-4xl mx-auto leading-relaxed">
            To be the leading creative agency that transforms businesses through innovative 
            design solutions, making every brand memorable and impactful in the digital age.
          </p>
        </div>
        
        <div className="grid md:grid-cols-3 gap-12">
          <div className="text-center">
            <div className="w-20 h-20 bg-white/10 rounded-full flex items-center justify-center mx-auto mb-6">
              <i className="ri-lightbulb-line w-10 h-10 flex items-center justify-center"></i>
            </div>
            <h3 className="text-2xl font-semibold mb-4">Innovation</h3>
            <p className="text-gray-300 leading-relaxed">
              We constantly push creative boundaries to deliver fresh, innovative solutions 
              that set our clients apart from the competition.
            </p>
          </div>
          
          <div className="text-center">
            <div className="w-20 h-20 bg-white/10 rounded-full flex items-center justify-center mx-auto mb-6">
              <i className="ri-heart-line w-10 h-10 flex items-center justify-center"></i>
            </div>
            <h3 className="text-2xl font-semibold mb-4">Passion</h3>
            <p className="text-gray-300 leading-relaxed">
              Every project is approached with genuine enthusiasm and dedication, 
              ensuring exceptional results that exceed expectations.
            </p>
          </div>
          
          <div className="text-center">
            <div className="w-20 h-20 bg-white/10 rounded-full flex items-center justify-center mx-auto mb-6">
              <i className="ri-trophy-line w-10 h-10 flex items-center justify-center"></i>
            </div>
            <h3 className="text-2xl font-semibold mb-4">Excellence</h3>
            <p className="text-gray-300 leading-relaxed">
              We maintain the highest standards in every aspect of our work, 
              from initial concept to final delivery.
            </p>
          </div>
        </div>
        
        <div className="mt-16 bg-white/5 rounded-lg p-8 text-center">
          <h3 className="text-2xl font-semibold mb-4">Our Mission</h3>
          <p className="text-lg text-gray-300 max-w-3xl mx-auto leading-relaxed">
            To empower businesses with compelling visual identities that communicate their 
            unique value proposition and create lasting connections with their target audiences.
          </p>
        </div>
      </div>
    </section>
  );
}