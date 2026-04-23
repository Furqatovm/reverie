const ExploreInterviews = () => {
    return (
      <section className="bg-secondary py-16 md:py-24"> 
        <div className="max-w-small-container mx-auto px-6 flex flex-col md:flex-row items-center justify-between gap-12 md:gap-20">
          
          {/* 1. Matn qismi */}
          <div className="w-full md:w-[45%] flex flex-col gap-6">
            <h3 className="text-[2rem] md:text-[2.5rem] font-bold text-black leading-tight font-serif">
              Explore interviews and research
            </h3>
            <p className="text-[1.1rem] md:text-[1.2rem] text-gray-700 leading-relaxed max-w-125">
              Discover in-depth interviews with ethnomusicologists, artists, and 
              researchers. Gain insights into Central Asia's cultural practices 
              through expert perspectives.
            </p>
  
            {/* Learn More + Strelka */}
            <div className="pt-2">
              <a 
                href="#" 
                className="group inline-flex items-center gap-3 text-[1.1rem] font-bold text-black transition-all duration-300"
              >
                <span className="border-b border-black pb-0.5 group-hover:border-gray-400 group-hover:text-gray-500 transition-all">
                  Learn more
                </span>
                
                {/* O'ngga qaragan strelka SVG */}
                <svg 
                  width="20" 
                  height="20" 
                  viewBox="0 0 24 24" 
                  fill="none" 
                  xmlns="http://www.w3.org/2000/svg"
                  className="transition-transform duration-300 group-hover:translate-x-2 group-hover:text-gray-500"
                >
                  <path 
                    d="M5 12H19M19 12L13 6M19 12L13 18" 
                    stroke="currentColor" 
                    strokeWidth="2" 
                    strokeLinecap="round" 
                    strokeLinejoin="round"
                  />
                </svg>
              </a>
            </div>
          </div>
  
          {/* 2. Rasm qismi */}
          <div className="w-full md:w-[50%]">
            <div className="relative aspect-[4/3] w-full overflow-hidden rounded-xl shadow-sm">
              <img 
                src="https://c8.alamy.com/comp/KTA7CT/a-gilded-room-in-the-tilla-kori-madrassa-the-registan-samarkand-uzbekistan-KTA7CT.jpg" 
                alt="Samarkand Registan" 
                className="w-full h-full object-cover object-center transition-transform duration-500 hover:scale-105"
              />
            </div>
          </div>
  
        </div>
      </section>
    )
  }
  
  export default ExploreInterviews;