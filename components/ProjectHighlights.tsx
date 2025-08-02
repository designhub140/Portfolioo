'use client';

export default function ProjectHighlights() {
  const projects = [
    {
      id: 1,
      title: "TechFlow Brand Identity",
      category: "Branding",
      image: "https://readdy.ai/api/search-image?query=modern%20minimalist%20logo%20design%20showcase%20on%20clean%20white%20background%2C%20professional%20brand%20identity%20presentation%2C%20sleek%20geometric%20patterns%2C%20black%20and%20white%20color%20scheme%2C%20contemporary%20graphic%20design%20portfolio%20piece%2C%20sophisticated%20typography&width=600&height=400&seq=proj1&orientation=landscape",
      description: "Complete brand redesign for a fintech startup"
    },
    {
      id: 2,
      title: "Luxury Fashion Campaign",
      category: "Print Design",
      image: "https://readdy.ai/api/search-image?query=elegant%20fashion%20magazine%20layout%20design%2C%20minimalist%20black%20and%20white%20aesthetic%2C%20high-end%20luxury%20brand%20presentation%2C%20clean%20typography%20and%20sophisticated%20composition%2C%20professional%20editorial%20design%2C%20contemporary%20fashion%20photography&width=600&height=400&seq=proj2&orientation=landscape",
      description: "High-end fashion magazine spread design"
    },
    {
      id: 3,
      title: "Eco Solutions Website",
      category: "Digital Design",
      image: "https://readdy.ai/api/search-image?query=clean%20modern%20website%20interface%20design%20on%20computer%20screen%2C%20minimalist%20web%20layout%20with%20black%20and%20white%20color%20scheme%2C%20professional%20UI%20UX%20design%2C%20contemporary%20digital%20design%20showcase%2C%20sleek%20user%20interface%20elements&width=600&height=400&seq=proj3&orientation=landscape",
      description: "Sustainable energy company web platform"
    },
    {
      id: 4,
      title: "Artisan Coffee Packaging",
      category: "Packaging",
      image: "https://readdy.ai/api/search-image?query=premium%20coffee%20packaging%20design%20with%20minimalist%20black%20and%20white%20branding%2C%20elegant%20product%20packaging%20display%2C%20sophisticated%20label%20design%2C%20contemporary%20branding%20elements%2C%20clean%20packaging%20presentation%20on%20white%20background&width=600&height=400&seq=proj4&orientation=landscape",
      description: "Premium coffee brand packaging series"
    },
    {
      id: 5,
      title: "Corporate Annual Report",
      category: "Print Design",
      image: "https://readdy.ai/api/search-image?query=professional%20corporate%20report%20design%20layout%2C%20clean%20minimalist%20business%20document%20presentation%2C%20black%20and%20white%20color%20palette%2C%20sophisticated%20typography%20and%20data%20visualization%2C%20contemporary%20business%20design%20aesthetic&width=600&height=400&seq=proj5&orientation=landscape",
      description: "Financial services annual report design"
    },
    {
      id: 6,
      title: "Music Festival Branding",
      category: "Event Branding",
      image: "https://readdy.ai/api/search-image?query=modern%20music%20festival%20poster%20design%2C%20minimalist%20black%20and%20white%20event%20branding%2C%20contemporary%20graphic%20design%20for%20entertainment%2C%20clean%20typography%20and%20geometric%20elements%2C%20professional%20event%20marketing%20materials&width=600&height=400&seq=proj6&orientation=landscape",
      description: "Complete visual identity for music event"
    }
  ];

  return (
    <section className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-black mb-8 leading-tight">
            Project Highlights
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
            Explore our latest work and see how we've helped brands achieve their visual goals 
            through strategic design solutions.
          </p>
        </div>
        
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project) => (
            <div key={project.id} className="bg-white rounded-lg overflow-hidden shadow-lg hover:shadow-xl transition-shadow cursor-pointer group">
              <div className="relative overflow-hidden">
                <img 
                  src={project.image}
                  alt={project.title}
                  className="w-full h-64 object-cover object-top group-hover:scale-105 transition-transform duration-300"
                />
                <div className="absolute top-4 left-4">
                  <span className="bg-black text-white px-3 py-1 text-sm font-medium rounded-full">
                    {project.category}
                  </span>
                </div>
              </div>
              <div className="p-6">
                <h3 className="text-xl font-semibold text-black mb-2">
                  {project.title}
                </h3>
                <p className="text-gray-600 leading-relaxed">
                  {project.description}
                </p>
                <div className="mt-4 flex items-center text-black font-medium cursor-pointer hover:text-gray-600 transition-colors">
                  <span className="mr-2">View Project</span>
                  <i className="ri-arrow-right-line w-4 h-4 flex items-center justify-center"></i>
                </div>
              </div>
            </div>
          ))}
        </div>
        
        <div className="text-center mt-12">
          <button className="bg-black text-white px-8 py-4 font-semibold hover:bg-gray-800 transition-colors cursor-pointer whitespace-nowrap">
            View All Projects
          </button>
        </div>
      </div>
    </section>
  );
}