const HeroAbout = () => {
    return (
      <section className="bg-primary text-navlink-color py-20 md:py-32 w-full">
        <div className="max-w-small-container w-full mx-auto px-6 flex flex-col md:flex-row justify-between items-start gap-12 md:gap-24">
          
          {/* Chap tomon: Gapni ko'paytirdik va center qildik */}
          <div className="flex flex-col gap-6 md:w-[45%]">
            <div>
              <h2 className="text-[2.5rem] md:text-[3.5rem] font-medium leading-[1.1] tracking-tight">
                About the project
              </h2>
              {/* Masofani gap-6 va mt-4 bilan ochdik */}
              <p className="text-[1rem] md:text-[1.1rem] font-medium opacity-80 mt-4 uppercase tracking-wide">
                Our project's purpose
              </p>

              <div className="pt-2 text-navlink-color!">
              <a 
                href="#" 
                className="group inline-flex items-center gap-3 text-[1.1rem] font-bold transition-all duration-300"
              >
                <span className="border-b border-navlink-color pb-0.5 group-hover:border-gray-400 group-hover:text-gray-500 transition-all">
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
          </div>
  
          {/* O'ng tomon */}
          <div className="md:w-[50%]">
            <p className="text-[1.2rem] md:text-[1.5rem] leading-[1.6] font-light opacity-95">
              This initiative focuses on documenting Central Asia's cultural heritage. 
              We document and share it through various media. Our goal is to highlight 
              the region's diverse practices. We support creatives and encourage 
              knowledge exchange.
            </p>
          </div>
  
        </div>
      </section>
    );
  };
  
  export default HeroAbout;